import React, { useState } from 'react';
import { Card, Typography, TextField, Box, MenuItem, ToggleButton, ToggleButtonGroup, Alert, FormControlLabel, Checkbox, Button, Autocomplete } from '@mui/material';
import { ToolPanel as Wrap, fmt, Hero, Rows, CommaInput } from './shared.jsx';
import { PTA_MODELS } from './pta-models.js';
import { RATES } from '../rates.js';

// FBR salaried slabs 2026-27 (Finance Act 2026), verified from multiple published tables:
// 0 to 600k, 1% to 1.2M, 11% to 2.2M (6,000+), 20% to 3.2M (116,000+), 25% to 4.1M (316,000+),
// 29% to 5.6M (541,000+), 32% to 7M (976,000+), 35% above (1,424,000+). Surcharge abolished for salaried.
const SALARY_SLABS = [[600000, 0, 0], [1200000, 0.01, 0], [2200000, 0.11, 6000], [3200000, 0.20, 116000], [4100000, 0.25, 316000], [5600000, 0.29, 541000], [7000000, 0.32, 976000], [Infinity, 0.35, 1424000]];
export function salaryTax(annual) {
  const slabs = SALARY_SLABS;
  for (let i = 0; i < slabs.length; i++) {
    const [limit, rate, fixed] = slabs[i]; const prev = i === 0 ? 0 : slabs[i - 1][0];
    if (annual <= limit) return fixed + rate * (annual - prev);
  }
  return 0;
}
// Which slab an annual salary falls in, for the result panel. Slab numbers
// match the guide table: 1 is up to Rs 600,000, 3 is 1,200,001-2,200,000 at 11%.
export function slabFor(annual) {
  for (let i = 0; i < SALARY_SLABS.length; i++) {
    const [limit, rate] = SALARY_SLABS[i]; const prev = i === 0 ? 0 : SALARY_SLABS[i - 1][0];
    if (annual <= limit) {
      if (i === 0) return `Slab 1: Up to Rs ${fmt(600000)} at 0%`;
      if (limit === Infinity) return `Slab ${i + 1}: Above Rs ${fmt(prev)} at ${rate * 100}%`;
      return `Slab ${i + 1}: Rs ${fmt(prev + 1)}-${fmt(limit)} at ${rate * 100}%`;
    }
  }
  return '';
}

export function SalaryTaxTool() {
  // Default is Rs 150,000 a month, so the result is visible on first load:
  // monthly tax Rs 6,000, take-home Rs 144,000, yearly tax Rs 72,000.
  const [mode, setMode] = useState('monthly');
  const [input, setInput] = useState('150000');
  const entered = parseFloat(input) || 0;
  const monthly = mode === 'monthly' ? entered : entered / 12;
  const annual = monthly * 12; const tax = salaryTax(annual);
  const switchMode = (nv) => { if (!nv || nv === mode) return; setInput(String(Math.round(nv === 'annual' ? monthly * 12 : monthly))); setMode(nv); };
  return (<Wrap note="Estimate only - FBR salaried slabs 2026-27 (Finance Act 2026). Allowances, deductions and payslip figures can change the final amount. Confirm from FBR / your payslip before filing.">
    <ToggleButtonGroup aria-label="Calculation method" value={mode} exclusive fullWidth onChange={(_, nv) => switchMode(nv)} sx={{ mb: 2 }}><ToggleButton value="monthly">Monthly salary</ToggleButton><ToggleButton value="annual">Annual salary</ToggleButton></ToggleButtonGroup>
    <TextField fullWidth label={mode === 'monthly' ? 'Monthly salary (Rs)' : 'Annual salary (Rs)'} type="number" value={input} onChange={(e) => setInput(e.target.value)} sx={{ '& input': { fontSize: 24, fontWeight: 500, fontVariantNumeric: 'tabular-nums' } }} />
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', my: 1.5 }} aria-label="Try a sample salary">
      {[50000, 100000, 150000, 250000].map(amount => {
        const sample = mode === 'monthly' ? amount : amount * 12;
        return <Button key={amount} size="small" variant={entered === sample ? 'contained' : 'outlined'} aria-pressed={entered === sample} onClick={() => setInput(String(sample))}>Rs {fmt(sample)}</Button>;
      })}
    </Box>
    {monthly > 0 && (<><Hero value={'Rs ' + fmt(tax / 12)} unit="Monthly tax deduction" eq={`Annual tax Rs ${fmt(tax)}`} /><Rows rows={[['Annual salary', 'Rs ' + fmt(annual)], ['Annual tax', 'Rs ' + fmt(tax)], ['Monthly take-home', 'Rs ' + fmt(monthly - tax / 12)], ['Annual take-home', 'Rs ' + fmt(annual - tax)], ['Effective rate', fmt(annual > 0 ? (tax / annual) * 100 : 0) + '%'], ['Tax slab', slabFor(annual)]]} /></>)}
    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Slabs: 0% to Rs 600,000 · 1% to 1.2M · 11% to 2.2M · 20% to 3.2M · 25% to 4.1M · 29% to 5.6M · 32% to 7M · 35% above 7M.</Typography>
  </Wrap>);
}
// BPS-2026 minimum basic pay, all 22 grades (Finance Division OM No.F.1(2)IMP/2026,
// 21 July 2026, effective 1 July 2026, merging ARA-2022 + ARA-2025). Verified 5 Nov 2026
// against the official chart; the same figures are in the BPS guide below the tool.
const BPS_2026_MIN = { 1: 16280, 2: 16600, 3: 17130, 4: 17650, 5: 18300, 6: 18930, 7: 19590, 8: 20290, 9: 20990, 10: 21680, 11: 22410, 12: 23750, 13: 25420, 14: 27060, 15: 28730, 16: 33720, 17: 54140, 18: 68330, 19: 105510, 20: 123090, 21: 136680, 22: 146770 };
// Annual increment + maximum basic pay per grade, from the same Finance Division
// OM chart (F.1(2)IMP/2026) - the full table is in the BPS guide. Running basic
// = minimum + stage x increment, up to the maximum. Stage 0 = starting basic.
// Spot-checked against published OM charts: BPS-16 33,720 / 2,720 / 115,320
// (30 increments), BPS-1 16,280 / 520 / 31,880, BPS-5 18,300 / 910 / 45,600.
const BPS_2026_INC = { 1: 520, 2: 590, 3: 700, 4: 800, 5: 910, 6: 1010, 7: 1100, 8: 1210, 9: 1310, 10: 1430, 11: 1580, 12: 1720, 13: 1880, 14: 2090, 15: 2380, 16: 2720, 17: 4110, 18: 5120, 19: 5450, 20: 8040, 21: 8920, 22: 10470 };
const BPS_2026_MAX = { 1: 31880, 2: 34300, 3: 38130, 4: 41650, 5: 45600, 6: 49230, 7: 52590, 8: 56590, 9: 60290, 10: 64580, 11: 69810, 12: 75350, 13: 81820, 14: 89760, 15: 100130, 16: 115320, 17: 136340, 18: 170730, 19: 214510, 20: 235650, 21: 261560, 22: 293350 };
export function BpsTool() {
  const [grade, setGrade] = useState('16'); const [stage, setStage] = useState('0'); const [basic, setBasic] = useState('33720'); const [hra, setHra] = useState('20000'); const [conv, setConv] = useState('5000'); const [med, setMed] = useState('3000'); const [adhoc, setAdhoc] = useState('10000');
  const g = parseInt(grade, 10);
  const minBasic = BPS_2026_MIN[g]; const inc = BPS_2026_INC[g]; const maxBasic = BPS_2026_MAX[g];
  const stages = (minBasic && inc && maxBasic) ? Math.round((maxBasic - minBasic) / inc) : 0;
  const basicFor = (gg, ss) => BPS_2026_MIN[parseInt(gg, 10)] + (parseInt(ss, 10) || 0) * BPS_2026_INC[parseInt(gg, 10)];
  const onGrade = (ng) => { setGrade(ng); setStage('0'); setBasic(String(BPS_2026_MIN[parseInt(ng, 10)])); };
  const onStage = (ns) => { setStage(ns); if (ns !== '') setBasic(String(basicFor(grade, ns))); };
  const b = parseFloat(basic) || 0; const gross = b + (parseFloat(hra) || 0) + (parseFloat(conv) || 0) + (parseFloat(med) || 0) + (parseFloat(adhoc) || 0); const tax = salaryTax(gross * 12) / 12;
  return (<Wrap note="BPS allowances vary by grade, city and department - no single fixed table is used here on purpose. Enter the allowances from your payslip. Gross minus FBR salary tax (2026-27 slabs) gives the take-home estimate.">
    <TextField select fullWidth label="BPS Grade" value={grade} onChange={(e) => onGrade(e.target.value)} sx={{ mb: 2 }}>{Array.from({ length: 22 }, (_, i) => i + 1).map((gg) => (<MenuItem key={gg} value={String(gg)}>BPS {gg}</MenuItem>))}</TextField>
    <TextField select fullWidth label="Pay stage (0 = starting basic)" value={stage} onChange={(e) => onStage(e.target.value)} sx={{ mb: 2 }}><MenuItem value="">Custom, typed basic below</MenuItem>{Array.from({ length: stages + 1 }, (_, i) => i).map((s) => (<MenuItem key={s} value={String(s)}>Stage {s}, Rs {fmt(basicFor(grade, String(s)))}</MenuItem>))}</TextField>
    {minBasic ? (<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>BPS {grade} (2026): starting basic Rs {fmt(minBasic)} · annual increment Rs {fmt(inc)} · maximum Rs {fmt(maxBasic)} · {stages} increments. Finance Division OM F.1(2)IMP/2026, 1 July 2026. Your actual basic comes from your payslip.</Typography>) : (<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Is grade ka 2026 minimum is tool mein nahi hai - apna actual basic payslip se likhen. Grade alone does not fix allowances; they vary by city and department.</Typography>)}
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))' }, gap: 2, mb: 2, '& > .MuiTextField-root': { mb: 0 } }}>
      <TextField fullWidth label="Basic pay (Rs/month)" type="number" value={basic} onChange={(e) => { setBasic(e.target.value); setStage(''); }} sx={{ mb: 2 }} />
      <TextField fullWidth label="House Rent Allowance (Rs)" type="number" value={hra} onChange={(e) => setHra(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Conveyance Allowance (Rs)" type="number" value={conv} onChange={(e) => setConv(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Medical Allowance (Rs)" type="number" value={med} onChange={(e) => setMed(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Ad hoc / other allowances (Rs)" type="number" value={adhoc} onChange={(e) => setAdhoc(e.target.value)} />
    </Box>
    {gross > 0 && (<><Hero value={'Rs ' + fmt(gross - tax)} unit="Monthly take-home (estimate)" /><Rows rows={[['Gross monthly', 'Rs ' + fmt(gross)], ['Monthly tax (estimate)', 'Rs ' + fmt(tax)], ['Basic pay', 'Rs ' + fmt(b)], ['Pay stage', stage === '' ? 'Custom (typed)' : 'Stage ' + stage + ' of ' + stages]]} /></>)}
  </Wrap>);
}
// PTA 2026-27 - FIXED bands, not percentages (except sales tax). SRO 1064(I)/2026, Finance Act 2026.
// Band: [max USD, RD, sales%, WHT filer, levy]
// Non-filer WHT = double filer WHT. Customs value = USD x exchange rate. DIRBS final amount is authoritative.
// Model values: PTA_MODELS from ./pta-models.js (FBR rulings VR 1999/2025, VR 1834/2023, VR 2070/2026;
// 'projected' = Oraan estimates, NOT FBR values; 'unlisted' = no published FBR value, USD entered manually).
const PTA_BANDS = [
  [30, 240, 18, 100, 100],
  [100, 2400, 18, 100, 200],
  [200, 6000, 18, 100, 200],
  [350, 8800, 18, 970, 1800],
  [500, 12000, 18, 5000, 4000],
  [700, 17600, 25, 11500, 8000],
  [Infinity, 17600, 25, 11500, 16000],
];
export function PtaTool() {
  const [cond, setCond] = useState('new'); const [model, setModel] = useState(null); const [usd, setUsd] = useState('500'); const [rate, setRate] = useState('280'); const [filer, setFiler] = useState('filer');
  const options = PTA_MODELS.filter((m) => cond === 'new' ? (m.kind === 'new' || m.kind === 'projected' || m.kind === 'unlisted') : m.kind === 'used');
  const label = (m) => {
    const base = m.brand + ' ' + m.model;
    if (m.kind === 'unlisted') return base + ', no official value';
    return base + ', $' + m.usd + (m.kind === 'projected' ? ' (Projected, estimate)' : m.kind === 'used' ? ' (Used)' : '');
  };
  const u = parseFloat(usd) || 0; const customs = u * (parseFloat(rate) || 0);
  const band = PTA_BANDS.find(([max]) => u <= max) || PTA_BANDS[PTA_BANDS.length - 1];
  const [_, rd, salesPct, whtF, levy] = band; const wht = filer === 'filer' ? whtF : whtF * 2; const sales = customs * salesPct / 100; const total = rd + sales + wht + levy;
  return (<Wrap note="Estimate only - PTA tax is charged on FBR's assessed customs value for your exact model, not the shop price. Sales tax is 18% up to $500 and 25% above. All other charges are fixed rupee amounts by band (SRO 1064(I)/2026). Confirm the final PSID amount on DIRBS (dirbs.pta.gov.pk) before paying.">
    <ToggleButtonGroup aria-label="Phone condition" value={cond} exclusive fullWidth onChange={(_, nv) => { if (nv) { setCond(nv); setModel(null); } }} sx={{ mb: 2 }}><ToggleButton value="new">New</ToggleButton><ToggleButton value="used">Used</ToggleButton></ToggleButtonGroup>
    <Autocomplete fullWidth sx={{ mb: 2 }} options={options} value={model} onChange={(_, v) => { setModel(v); if (v && v.usd != null) setUsd(String(v.usd)); }} getOptionLabel={label} isOptionEqualToValue={(o, v) => o.brand === v.brand && o.model === v.model && o.usd === v.usd && o.kind === v.kind} filterOptions={(opts, state) => { const q = state.inputValue.trim().toLowerCase(); if (!q) return []; return opts.filter((m) => (m.brand + ' ' + m.model).toLowerCase().includes(q)).slice(0, 100); }} noOptionsText="Type a phone name to search" renderOption={(props, m) => (<li {...props} key={m.brand + '|' + m.model + '|' + m.usd + '|' + m.kind}>{label(m)}</li>)} renderInput={(params) => (<TextField {...params} label="Phone model, type to search" />)} />
    {model && model.kind === 'projected' && (<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Projected value, FBR has not valued this model yet. DIRBS final PSID is authoritative.</Typography>)}
    {model && model.kind === 'unlisted' && (<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>No official FBR value for this model yet, enter the USD value yourself.</Typography>)}
    <TextField fullWidth label="Phone customs value (USD) - editable" type="number" value={usd} onChange={(e) => setUsd(e.target.value)} sx={{ mb: 2 }} />
    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Values are FBR-published customs values (new and used). Projected values are estimates. For models not listed, enter the DIRBS assessed value. DIRBS final PSID is authoritative.</Typography>
    <TextField fullWidth label="Exchange rate (Rs per USD)" type="number" value={rate} onChange={(e) => setRate(e.target.value)} sx={{ mb: 2 }} />
    <ToggleButtonGroup aria-label="Filing status" value={filer} exclusive fullWidth onChange={(_, nv) => nv && setFiler(nv)} sx={{ mb: 2 }}><ToggleButton value="filer">Filer (ATL)</ToggleButton><ToggleButton value="nonfiler">Non-filer (WHT double)</ToggleButton></ToggleButtonGroup>
    {u > 0 && (<><Hero value={'Rs ' + fmt(total)} unit="Total PTA tax (estimate)" /><Rows rows={[['Customs value', 'Rs ' + fmt(customs)], ['Regulatory Duty (fixed)', 'Rs ' + fmt(rd)], ['Sales Tax (' + salesPct + '%)', 'Rs ' + fmt(sales)], ['Income Tax / WHT', 'Rs ' + fmt(wht)], ['Handset Levy (fixed)', 'Rs ' + fmt(levy)]]} /></>)}
    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Bands: up to $30 · $31-100 · $101-200 · $201-350 · $351-500 · $501-700 · above $700. Example check: $500 at Rs 280 = Rs 12,000 + Rs 25,200 + Rs 5,000 + Rs 4,000 = Rs 46,200 (filer, with levy).</Typography>
  </Wrap>);
}
// Freelancer Tax Calculator - section 154A flat rates on export receipts.
// Receipts may be entered in PKR or USD (freelancers earn in USD); USD is
// converted at the rate you type (default Rs 280 per USD - edit it to today's
// rate). Rates: Filer+PSEB 0.25%, Filer 1%, Non-filer+PSEB 0.50%, Non-filer 2%.
export function FreelancerTool() {
  const [cur, setCur] = useState('pkr'); const [rec, setRec] = useState('1000000'); const [fx, setFx] = useState('280'); const [pseb, setPseb] = useState('yes'); const [filer, setFiler] = useState('filer');
  const switchCur = (nv) => { if (!nv || nv === cur) return; const r = parseFloat(fx) || 0; const v = parseFloat(rec) || 0; setRec(String(Math.round(nv === 'usd' ? (r ? v / r : v) : v * r))); setCur(nv); };
  const receipts = cur === 'usd' ? (parseFloat(rec) || 0) * (parseFloat(fx) || 0) : parseFloat(rec) || 0;
  const rate = filer === 'filer' ? (pseb === 'yes' ? 0.25 : 1) : (pseb === 'yes' ? 0.5 : 2);
  const tax = receipts * rate / 100;
  return (<Wrap note="Section 154A, Finance Act 2026 - 0.25% rate for PSEB-registered IT/ITeS exporters extended through Tax Year 2029. Income must come through a bank and a return must be filed for the rate to be final. Confirm from FBR / your tax adviser.">
    <ToggleButtonGroup aria-label="Currency" value={cur} exclusive fullWidth onChange={(_, nv) => switchCur(nv)} sx={{ mb: 2 }}><ToggleButton value="pkr">Receipts in PKR</ToggleButton><ToggleButton value="usd">Receipts in USD</ToggleButton></ToggleButtonGroup>
    {cur === 'usd' && (<TextField fullWidth label="Exchange rate (Rs per USD)" type="number" value={fx} onChange={(e) => setFx(e.target.value)} sx={{ mb: 2 }} />)}
    <ToggleButtonGroup aria-label="PSEB registration" value={pseb} exclusive fullWidth onChange={(_, nv) => nv && setPseb(nv)} sx={{ mb: 2 }}><ToggleButton value="yes">PSEB registered</ToggleButton><ToggleButton value="no">Not registered</ToggleButton></ToggleButtonGroup>
    <ToggleButtonGroup aria-label="Filing status" value={filer} exclusive fullWidth onChange={(_, nv) => nv && setFiler(nv)} sx={{ mb: 2 }}><ToggleButton value="filer">Filer</ToggleButton><ToggleButton value="nonfiler">Non-filer</ToggleButton></ToggleButtonGroup>
    <CommaInput label={cur === 'usd' ? 'Annual freelance export receipts (USD)' : 'Annual freelance export receipts (Rs)'} value={rec} onChange={setRec} />
    {receipts > 0 && (<><Hero value={'Rs ' + fmt(tax)} unit="Tax (final, estimate)" /><Rows rows={[['Receipts', 'Rs ' + fmt(receipts)], ...(cur === 'usd' ? [['Receipts in USD', '$' + fmt(parseFloat(rec) || 0) + ' × Rs ' + fmt(parseFloat(fx) || 0)]] : []), ['Rate used', fmt(rate) + '%'], ['Take-home', 'Rs ' + fmt(receipts - tax)]]} /></>)}
    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Rates: Filer+PSEB 0.25% · Filer, no PSEB 1% · Non-filer+PSEB 0.50% · Non-filer, no PSEB 2%.</Typography>
  </Wrap>);
}
// Token tax 2026-27 - Punjab & Islamabad (Finance Act 2026), Sindh & KPK fixed
// yearly schedules. Section 234 advance income tax (FBR Withholding Tax Rate
// Card, Tax Year 2027): filer annual amounts by engine size, doubled for
// non-filers (statutory rate; some Excise offices collect 3x in practice, see
// note). Lump-sum Sec-234 applies where the token is paid once for life.
// No Sec-234 on cars used in Pakistan for more than 10 years.
const SINDH_TOKEN = [[1000, 1500], [1300, 2000], [1600, 4000], [2000, 4500], [2500, 5000], [Infinity, 7000]];
const KPK_TOKEN = [[1000, 2000], [1300, 3000], [1500, 4000], [2500, 5000], [Infinity, 8000]];
// [max cc, filer annual, filer lump sum]
const SEC234 = [[1000, 800, 10000], [1199, 1500, 18000], [1299, 1750, 20000], [1499, 2500, 30000], [1599, 3750, 45000], [1999, 4500, 60000], [Infinity, 10000, 120000]];
export function TokenTool() {
  const [prov, setProv] = useState('Punjab'); const [vehicle, setVehicle] = useState('car'); const [cc, setCc] = useState('1300'); const [invoice, setInvoice] = useState('4000000'); const [filer, setFiler] = useState('filer'); const [early, setEarly] = useState(false); const [oldCar, setOldCar] = useState(false);
  const engine = parseFloat(cc) || 0; const inv = parseFloat(invoice) || 0;
  const s234 = SEC234.find(([max]) => engine <= max) || SEC234[SEC234.length - 1];
  let token = 0; let kind = ''; let sec234 = 0; let secKind = ''; let prof = 0;
  if (vehicle === 'motorcycle') { token = 1500; kind = 'Lifetime (one-time)'; sec234 = 0; secKind = 'Not charged on motorcycles'; }
  else if (prov === 'Punjab' || prov === 'Islamabad') {
    const pct = prov === 'Punjab' ? (engine > 2000 ? 0.004 : 0.003) : (engine > 2000 ? 0.0035 : 0.0025);
    if (engine <= 1000) { token = 20000; kind = 'Lifetime (one-time)'; sec234 = oldCar ? 0 : s234[2] * (filer === 'filer' ? 1 : 2); secKind = 'Section 234 lump sum'; }
    else { token = inv * pct; kind = 'Annual'; if (early) token *= 0.9; sec234 = oldCar ? 0 : s234[1] * (filer === 'filer' ? 1 : 2); secKind = 'Section 234 annual'; if (prov === 'Punjab') prof = 200; }
  } else if (prov === 'Sindh') { token = (SINDH_TOKEN.find(([max]) => engine <= max) || SINDH_TOKEN[SINDH_TOKEN.length - 1])[1]; kind = 'Annual'; sec234 = oldCar ? 0 : s234[1] * (filer === 'filer' ? 1 : 2); secKind = 'Section 234 annual'; }
  else { token = (KPK_TOKEN.find(([max]) => engine <= max) || KPK_TOKEN[KPK_TOKEN.length - 1])[1]; kind = 'Annual'; sec234 = oldCar ? 0 : s234[1] * (filer === 'filer' ? 1 : 2); secKind = 'Section 234 annual'; }
  if (oldCar && vehicle === 'car') secKind = 'Not charged - car used in Pakistan over 10 years';
  const total = token + sec234 + prof;
  const showInvoice = vehicle === 'car' && (prov === 'Punjab' || prov === 'Islamabad') && engine > 1000;
  const showEarly = vehicle === 'car' && (prov === 'Punjab' || prov === 'Islamabad') && engine > 1000;
  return (<Wrap note="Token tax 2026-27. Punjab above 1000cc: 0.3% (1001-2000cc) / 0.4% (above 2000cc) of invoice price per year; Islamabad: 0.25% / 0.35%. Up to 1000cc: Rs 20,000 lifetime once. Sindh and KPK use fixed yearly amounts by engine size. Section 234 advance income tax is added by engine size (filer amounts shown in the guide; non-filers pay double under the FBR rate card, though some Excise offices collect three times in practice, so check your payment slip). 10% rebate if the full year is paid by 31 August. Balochistan uses its own schedule - check your provincial excise office. Motorcycles: Rs 1,500 lifetime in Punjab.">
    <ToggleButtonGroup aria-label="Vehicle type" value={vehicle} exclusive fullWidth onChange={(_, nv) => nv && setVehicle(nv)} sx={{ mb: 2 }}><ToggleButton value="car">Car</ToggleButton><ToggleButton value="motorcycle">Motorcycle</ToggleButton></ToggleButtonGroup>
    <TextField select fullWidth label="Province" value={prov} onChange={(e) => setProv(e.target.value)} sx={{ mb: 2 }}>{['Punjab', 'Islamabad', 'Sindh', 'KPK'].map((p) => (<MenuItem key={p} value={p}>{p}</MenuItem>))}</TextField>
    {vehicle === 'car' && (<>
      <TextField fullWidth label="Engine size (cc)" type="number" value={cc} onChange={(e) => setCc(e.target.value)} sx={{ mb: 2 }} />
      {showInvoice && (<TextField fullWidth label="Invoice price (Rs)" type="number" value={invoice} onChange={(e) => setInvoice(e.target.value)} sx={{ mb: 2 }} />)}
      <ToggleButtonGroup aria-label="Filing status" value={filer} exclusive fullWidth onChange={(_, nv) => nv && setFiler(nv)} sx={{ mb: 2 }}><ToggleButton value="filer">Filer (ATL)</ToggleButton><ToggleButton value="nonfiler">Non-filer (Sec-234 double)</ToggleButton></ToggleButtonGroup>
      <FormControlLabel control={<Checkbox checked={oldCar} onChange={(e) => setOldCar(e.target.checked)} />} label="Car used in Pakistan for more than 10 years (no Section 234)" />
      {showEarly && (<FormControlLabel control={<Checkbox checked={early} onChange={(e) => setEarly(e.target.checked)} />} label="Paid in full by 31 August 2027 (10% rebate, annual tax only)" />)}
    </>)}
    {vehicle === 'motorcycle' && (<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Motorcycle token is Rs 1,500 once for life in Punjab. Other provinces charge their own motorcycle rates - check your excise office.</Typography>)}
    {engine > 0 && (<><Hero value={'Rs ' + fmt(total)} unit={kind + ' token tax + Section 234'} /><Rows rows={[['Province', prov], ['Vehicle', vehicle === 'car' ? 'Car, ' + fmt(engine) + ' cc' : 'Motorcycle'], ['Token tax (' + kind.toLowerCase() + ')', 'Rs ' + fmt(token)], [secKind, 'Rs ' + fmt(sec234)], ...(prof ? [['Punjab professional tax', 'Rs ' + fmt(prof)]] : []), ['Total due', 'Rs ' + fmt(total)]]} /></>)}
    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Check: 1300cc Punjab filer, Rs 4,000,000 invoice = token 0.3% = Rs 12,000 + Section 234 Rs 2,500 + professional tax Rs 200 = Rs 14,700 a year; with early rebate the token is Rs 10,800.</Typography>
  </Wrap>);
}
export function ZakatTool() {
  const [cash, setCash] = useState('500000'); const [goldG, setGoldG] = useState('20'); const [goldR, setGoldR] = useState(String(Math.round(RATES.goldTola / 11.664))); const [silG, setSilG] = useState('0'); const [silR, setSilR] = useState('511'); const [stocks, setStocks] = useState('0'); const [debts, setDebts] = useState('0');
  const total = (parseFloat(cash) || 0) + (parseFloat(goldG) || 0) * (parseFloat(goldR) || 0) + (parseFloat(silG) || 0) * (parseFloat(silR) || 0) + (parseFloat(stocks) || 0) - (parseFloat(debts) || 0);
  const goldNisabVal = 87.48 * (parseFloat(goldR) || 0); const silNisabVal = 612.36 * (parseFloat(silR) || 0);
  const nisabCands = [goldNisabVal, silNisabVal].filter((x) => x > 0); const nisab = nisabCands.length ? Math.min(...nisabCands) : 0;
  const belowNisab = nisab > 0 && total < nisab;
  const zakat = total > 0 && !belowNisab ? total * 0.025 : 0;
  return (<Wrap note="Zakat is 2.5% of zakatable wealth held for a lunar year, above nisab. Gold nisab is 87.48 grams, silver nisab is 612.36 grams. For religious rulings, confirm with a scholar.">
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))' }, gap: 2, mb: 2, '& > .MuiTextField-root': { mb: 0 } }}>
      <TextField fullWidth label="Cash + bank (Rs)" type="number" value={cash} onChange={(e) => setCash(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Gold (grams)" type="number" value={goldG} onChange={(e) => setGoldG(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Gold rate (Rs per gram)" type="number" value={goldR} onChange={(e) => setGoldR(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Silver (grams)" type="number" value={silG} onChange={(e) => setSilG(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Silver rate (Rs per gram)" type="number" value={silR} onChange={(e) => setSilR(e.target.value)} sx={{ mb: 2 }} />
    </Box>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{'Default rates: gold ' + RATES.goldUpdated + ' APGJSA benchmark Rs ' + fmt(RATES.goldTola) + ' per tola (Rs ' + fmt(Math.round(RATES.goldTola / 11.664)) + ' per gram); silver 10 Nov 2026 Rs 5,960 per tola (Rs 511 per gram). Rates change daily - edit to the current rate.'}</Typography>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))' }, gap: 2, mb: 2, '& > .MuiTextField-root': { mb: 0 } }}>
      <TextField fullWidth label="Stocks / investments (Rs)" type="number" value={stocks} onChange={(e) => setStocks(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth label="Debts to pay (Rs)" type="number" value={debts} onChange={(e) => setDebts(e.target.value)} />
    </Box>
    {total > 0 && (<><Hero value={'Rs ' + fmt(zakat)} unit={belowNisab ? 'Zakat due - below nisab (Rs 0)' : 'Zakat due (2.5%)'} /><Rows rows={[['Total zakatable wealth', 'Rs ' + fmt(total)], ['Nisab threshold (lower of gold/silver)', nisab > 0 ? 'Rs ' + fmt(nisab) : '- (enter gold/silver rate)'], ['Gold nisab value (87.48g)', 'Rs ' + fmt(goldNisabVal)], ['Silver nisab value (612.36g)', 'Rs ' + fmt(silNisabVal)], ['Gold value', 'Rs ' + fmt((parseFloat(goldG) || 0) * (parseFloat(goldR) || 0))], ['Silver value', 'Rs ' + fmt((parseFloat(silG) || 0) * (parseFloat(silR) || 0))]]} /></>)}
    {belowNisab && <Alert severity="warning" sx={{ mt: 2 }}>Total wealth is below nisab (Rs {fmt(nisab)}), so no Zakat is due on this amount. Zakat is only due when wealth is at or above nisab and held for a lunar year.</Alert>}
  </Wrap>);
}
