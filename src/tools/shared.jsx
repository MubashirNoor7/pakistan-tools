// Tiny shared helpers used by the tool modules (kept small on purpose: this file
// is the only tool code the home page loads up front).
import React, { useState, useRef } from 'react';
import { Card, CardContent, Box, Typography, List, ListItem, ListItemText, Button, TextField } from '@mui/material';
import { alpha } from '@mui/material/styles';
export const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
// Thousand separators for a digits-only string: '1000000' -> '1,000,000'.
export const formatCommas = (digits) => String(digits || '').replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// Copy text to the clipboard, with a fallback for browsers without it.
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { return document.execCommand('copy'); } finally { ta.remove(); }
    } catch (e2) { return false; }
  }
}

// Small "Copy result" button with brief "Copied" feedback.
export function CopyResultButton({ text }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef(null);
  const onCopy = async () => {
    const ok = await copyText(text); setFailed(!ok);
    if (ok) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }
  };
  return (<><Button size="small" variant="outlined" onClick={onCopy} sx={{ mt: 1.5 }}>{copied ? 'Copied' : 'Copy result'}</Button>{failed && <Typography role="status" sx={{ userSelect: 'all' }}>Select and copy: {text}</Typography>}</>);
}

export function ToolPanel({ children, note }) {
  return <Card elevation={0}><CardContent>
    {children}
    {note && <Box component="details" sx={{ '&:last-child': { mt: 2, mb: 0 } }}>
      <summary>Notes and limits</summary>
      <Typography component="div" variant="body2" color="text.secondary">{note}</Typography>
    </Box>}
  </CardContent></Card>;
}

export function Hero({ value, unit, eq }) {
  const text = (unit ? unit + ' — ' : '') + value + (eq ? ' (' + eq + ')' : '');
  return <Box sx={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',columnGap:2,
    p:{xs:2,sm:2.5},my:2,borderRadius:'16px',overflowWrap:'anywhere',border:'1px solid',
    borderColor: theme=>alpha(theme.palette.primary.main,0.22),bgcolor:theme=>alpha(theme.palette.primary.main,0.07),
    '& > button':{mt:0.75,bgcolor:'background.paper',px:1.75}}}>
    <Box role="status" aria-atomic="true" sx={{flex:'1 1 260px',minWidth:0}}>
      {unit && <Typography fontWeight={600} sx={{fontSize:'0.94rem',mb:0.5}}>{unit}</Typography>}
      <Typography component="p" fontWeight={740} color="primary.main" sx={{fontVariantNumeric:'tabular-nums',fontSize:String(value).length>24?{xs:'1.3rem',sm:'1.55rem'}:{xs:'1.75rem',sm:'2.15rem'},lineHeight:1.2,letterSpacing:'-0.03em'}}>{value}</Typography>
      {eq && <Typography variant="body2" color="text.secondary" sx={{mt:0.75}}>{eq}</Typography>}
    </Box>
    <CopyResultButton text={text}/>
  </Box>;
}
export function Rows({ rows, expanded = false }) {
  if (!expanded && rows.length > 4) {
    return <><Rows rows={rows.slice(0, 3)} expanded />
      <details><summary>More details ({rows.length - 3})</summary>
        <Rows rows={rows.slice(3)} expanded />
      </details></>;
  }
  return (<List disablePadding>{rows.map(([k, v], i) => (<ListItem key={k + '-' + i} sx={{ gap: 2, overflowWrap: 'anywhere', '& > .MuiListItemText-root': { minWidth: '35%' } }} disableGutters divider={i < rows.length - 1}><ListItemText primary={k} primaryTypographyProps={{ color: 'text.secondary' }} /><Typography fontWeight={600} sx={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums', minWidth: 0 }}>{v}</Typography></ListItem>))}</List>);
}

// A number input that shows thousand separators as you type (1,000,000)
// while the stored value stays digits-only, so the maths is untouched.
// The cursor is kept in place by counting the digits before it and putting
// it back after the same number of digits in the formatted value.
export function CommaInput({ label, value, onChange, sx }) {
  const ref = useRef(null);
  const handleChange = (e) => {
    const el = e.target;
    const raw = el.value;
    const cursor = el.selectionStart == null ? raw.length : el.selectionStart;
    const digitsBefore = raw.slice(0, cursor).replace(/\D/g, '').length;
    const digits = raw.replace(/\D/g, '');
    onChange(digits);
    const formatted = formatCommas(digits);
    el.value = formatted;
    let pos = 0, seen = 0;
    while (pos < formatted.length && seen < digitsBefore) { if (/\d/.test(formatted[pos])) seen++; pos++; }
    el.setSelectionRange(pos, pos);
  };
  return (<TextField inputRef={ref} fullWidth label={label} type="text" value={formatCommas(value)} onChange={handleChange} inputProps={{ inputMode: 'numeric', autoComplete: 'off' }} sx={sx} />);
}

export function termMonths(years) {
  const months = Math.round(Number(years) * 12);
  return months >= 1 && months <= 1200 ? months : 0;
}

export function Sample({kind, busy, load}) {
  const [working,setWorking]=useState(false);
  const [error,setError]=useState(false);
  return <Box sx={{display:'flex',gap:1,justifyContent:'space-between',flexWrap:'wrap',alignItems:'center',mb:1.5}}>
    <Typography variant="body2" color="text.secondary">Files stay on this device</Typography>
    <Button variant="outlined" disabled={busy || working} onClick={async()=>{
      setError(false);setWorking(true);
      try { const {sampleFile}=await import('./sample.js'); await load(await sampleFile(kind)); }
      catch {setError(true);}
      finally {setWorking(false);}
    }}>{working?'Preparing…':'Try a sample'}</Button>
    {error && <Typography role="alert">Sample unavailable. Choose a file to continue.</Typography>}
  </Box>;
}
export function useDownloads(items) {
  const previous=useRef([]);
  React.useEffect(()=>{
    const urls=items.map(x=>x.url).filter(Boolean);
    for(const url of previous.current) if(!urls.includes(url)) URL.revokeObjectURL(url);
    previous.current=urls;
  });
  React.useEffect(()=>()=>previous.current.forEach(url=>URL.revokeObjectURL(url)),[]);
}
