import { TOOL_CONTEXT } from './tool-context.js';
import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { AppBar, Toolbar, Typography, Container, Card, CardContent, Box, TextField, Button, Accordion, AccordionSummary, AccordionDetails, Table, TableBody, TableRow, TableCell, CssBaseline, Link, CircularProgress, InputAdornment, IconButton, ToggleButton, ToggleButtonGroup, Select, MenuItem, InputLabel, FormControl, Fab, Snackbar } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FeedbackIcon from '@mui/icons-material/Feedback';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { fmt, copyText } from './tools/shared.jsx';
// Tool components load on demand (one small chunk per module) so the home page
// never downloads calculator code the visitor has not opened yet.
const MarlaTool = lazy(() => import('./tools/property.jsx').then((m) => ({ default: m.MarlaTool })));
const KanalTool = lazy(() => import('./tools/property.jsx').then((m) => ({ default: m.KanalTool })));
const PlotSizeTool = lazy(() => import('./tools/property.jsx').then((m) => ({ default: m.PlotSizeTool })));
const PlotPriceTool = lazy(() => import('./tools/property.jsx').then((m) => ({ default: m.PlotPriceTool })));
const SalaryTaxTool = lazy(() => import('./tools/tax.jsx').then((m) => ({ default: m.SalaryTaxTool })));
const BpsTool = lazy(() => import('./tools/tax.jsx').then((m) => ({ default: m.BpsTool })));
const PtaTool = lazy(() => import('./tools/tax.jsx').then((m) => ({ default: m.PtaTool })));
const FreelancerTool = lazy(() => import('./tools/tax.jsx').then((m) => ({ default: m.FreelancerTool })));
const ZakatTool = lazy(() => import('./tools/tax.jsx').then((m) => ({ default: m.ZakatTool })));
const FuelTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.FuelTool })));
const PetrolPriceTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.PetrolPriceTool })));
const Gta6PriceTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6PriceTool })));
const Gta6DownloadTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6DownloadTool })));
const Gta6CountdownTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6CountdownTool })));
const Gta6PcCheckTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6PcCheckTool })));
const Gta6TotalCostTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6TotalCostTool })));
const Gta6PreorderTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6PreorderTool })));
const Gta6StorageTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6StorageTool })));
const Gta6NzTrickTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6NzTrickTool })));
const Gta6PcDateTool = lazy(() => import('./tools/gta.jsx').then((m) => ({ default: m.Gta6PcDateTool })));
const HeicTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.HeicTool })));
const ElectricityTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.ElectricityTool })));
const GasTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.GasTool })));
const TokenTool = lazy(() => import('./tools/tax.jsx').then((m) => ({ default: m.TokenTool })));
const DailyWageTool = lazy(() => import('./tools/wage.jsx').then((m) => ({ default: m.DailyWageTool })));
const EobiTool = lazy(() => import('./tools/benefits.jsx').then((m) => ({ default: m.EobiTool })));
const GratuityTool = lazy(() => import('./tools/benefits.jsx').then((m) => ({ default: m.GratuityTool })));
const ProvidentFundTool = lazy(() => import('./tools/benefits.jsx').then((m) => ({ default: m.ProvidentFundTool })));
const RetirementTool = lazy(() => import('./tools/benefits.jsx').then((m) => ({ default: m.RetirementTool })));
const WebpTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.WebpTool })));
const JpgToWebpTool = lazy(() => import('./tools/utility.jsx').then((m) => ({ default: m.JpgToWebpTool })));
const RentVsBuyTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.RentVsBuyTool })));
const TaxSlabTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.TaxSlabTool })));
const GoldTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.GoldTool })));
const PrizeBondTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.PrizeBondTool })));
const JpgToPdfTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.JpgToPdfTool })));
const FuelAverageTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.FuelAverageTool })));
const CurrencyTool = lazy(() => import('./tools/newtools.jsx').then((m) => ({ default: m.CurrencyTool })));
const LoanEmiTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.LoanEmiTool })));
const MortgageTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.MortgageTool })));
const QrTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.QrTool })));
const BmiTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.BmiTool })));
const AgeTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.AgeTool })));
const PercentageTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.PercentageTool })));
const WordCounterTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.WordCounterTool })));
const TypingTestTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.TypingTestTool })));
const FractionTool = lazy(() => import('./tools/mathtools.jsx').then((m) => ({ default: m.FractionTool })));
const FactorTool = lazy(() => import('./tools/mathtools.jsx').then((m) => ({ default: m.FactorTool })));
const LcmTool = lazy(() => import('./tools/mathtools.jsx').then((m) => ({ default: m.LcmTool })));
const PasswordTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.PasswordTool })));
const CgpaTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.CgpaTool })));
const PngToJpgTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.PngToJpgTool })));
const PdfToJpgTool = lazy(() => import('./tools/globaltools.jsx').then((m) => ({ default: m.PdfToJpgTool })));
const SalaryCalcTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.SalaryCalcTool })));
const SipTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.SipTool })));
const DateCalcTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.DateCalcTool })));
const AreaCalcTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.AreaCalcTool })));
const HomeLoanTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.HomeLoanTool })));
const UnitConverterTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.UnitConverterTool })));
const LoveTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.LoveTool })));
const AttendanceTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.AttendanceTool })));
const CarLoanTool = lazy(() => import('./tools/countrytools.jsx').then((m) => ({ default: m.CarLoanTool })));
const HtmlToVideoTool = lazy(() => import('./tools/htmltovideo.jsx').then((m) => ({ default: m.HtmlToVideoTool })));
const WhatsMyIpTool = lazy(() => import('./tools/iptool.jsx').then((m) => ({ default: m.WhatsMyIpTool })));
// Preload a tool's chunk on hover/focus so the tool opens without the
// "Loading calculator..." wait. The import is cached, so React.lazy reuses
// the same chunk - the home page still downloads nothing up front.
const MODULE_LOADERS = {
  property: () => import('./tools/property.jsx'),
  tax: () => import('./tools/tax.jsx'),
  utility: () => import('./tools/utility.jsx'),
  gta: () => import('./tools/gta.jsx'),
  newtools: () => import('./tools/newtools.jsx'),
  globaltools: () => import('./tools/globaltools.jsx'),
  countrytools: () => import('./tools/countrytools.jsx'),
  htmltovideo: () => import('./tools/htmltovideo.jsx'),
  iptool: () => import('./tools/iptool.jsx'),
  wage: () => import('./tools/wage.jsx'),
  benefits: () => import('./tools/benefits.jsx'),
  mathtools: () => import('./tools/mathtools.jsx'),
};
const TOOL_MODULE = {
  marla: 'property', kanal: 'property', plotsize: 'property', plotprice: 'property',
  salarytax: 'tax', bps: 'tax', pta: 'tax', freelancer: 'tax', zakat: 'tax', tokentax: 'tax',
  fuel: 'utility', petrolprice: 'utility', heic: 'utility', webp: 'utility', jpgtowebp: 'utility', electricity: 'utility', gasbill: 'utility',
  gta6price: 'gta', gta6download: 'gta', gta6countdown: 'gta', gta6pccheck: 'gta', gta6totalcost: 'gta', gta6preorder: 'gta', gta6storage: 'gta', gta6nztick: 'gta', gta6pcdate: 'gta',
  rentvsbuy: 'newtools', taxslab: 'newtools', gold: 'newtools', prizebond: 'newtools', jpgtopdf: 'newtools', fuelavg: 'newtools', currency: 'newtools',
  loanemi: 'globaltools', mortgage: 'globaltools', qr: 'globaltools', bmi: 'globaltools', age: 'globaltools', percentage: 'globaltools', wordcounter: 'globaltools', typingtest: 'globaltools', password: 'globaltools', cgpa: 'globaltools', pngtojpg: 'globaltools', pdftojpg: 'globaltools',
  salarycalc: 'countrytools', sip: 'countrytools', datecalc: 'countrytools', areacalc: 'countrytools', homeloan: 'countrytools', unitconv: 'countrytools', love: 'countrytools', attendance: 'countrytools', carloan: 'countrytools',
  htmltovideo: 'htmltovideo', whatsmyip: 'iptool', dailywage: 'wage',
  eobi: 'benefits', gratuity: 'benefits', providentfund: 'benefits', retirement: 'benefits',
  fraction: 'mathtools', factor: 'mathtools', lcm: 'mathtools',
};
const preloadedModules = new Set();
function preloadTool(id) {
  const mod = TOOL_MODULE[id];
  if (!mod || preloadedModules.has(mod)) return;
  preloadedModules.add(mod);
  MODULE_LOADERS[mod]().catch(() => {});
}
import { CONTENT_UPDATED, loadGuide } from './content.js';
import { SEO_BY_ID, BASE_URL, HOME_TITLE, HOME_DESC, seoTitle, toolUrl, pageUrl } from './seo-data.js';

const TOOLS = [
  { id: 'marla', title: 'Marla to Square Feet Converter – 225, 250 & 272.25', display: 'Marla to Square Feet', cat: 'Property', Component: MarlaTool },
  { id: 'kanal', title: 'Kanal to Marla & Square Feet Converter Pakistan', display: 'Kanal to Marla', cat: 'Property', Component: KanalTool },
  { id: 'plotsize', title: 'Plot Size Calculator – Length & Width to Marla', display: 'Plot Size Calculator', cat: 'Property', Component: PlotSizeTool },
  { id: 'plotprice', title: 'Price per Marla Calculator – Plot & Land Value', display: 'Price per Marla Calculator', cat: 'Property', Component: PlotPriceTool },
  { id: 'salarytax', title: 'Salary Tax Calculator Pakistan 2026–27 – FBR Slabs', display: 'Salary Tax Calculator Pakistan 2026–27', cat: 'Tax & salary', Component: SalaryTaxTool },
  { id: 'bps', title: 'BPS Salary Calculator 2026–27 Pakistan – Basic Pay', display: 'BPS Salary Calculator 2026–27', cat: 'Tax & salary', Component: BpsTool },
  { id: 'pta', title: 'PTA Tax Calculator Pakistan – CNIC & Passport', display: 'PTA Tax Calculator', cat: 'Tax & salary', Component: PtaTool },
  { id: 'freelancer', title: 'Freelancer Tax Calculator Pakistan – PSEB & 154A', display: 'Freelancer Tax Calculator', cat: 'Tax & salary', Component: FreelancerTool },
  { id: 'zakat', title: 'Zakat Calculator Pakistan – Gold, Cash & Silver', display: 'Zakat Calculator', cat: 'Tax & salary', Component: ZakatTool },
  { id: 'tokentax', title: 'Vehicle Token Tax Calculator Pakistan 2026–27', display: 'Vehicle Token Tax Calculator', cat: 'Money & Tax', Component: TokenTool },
  { id: 'dailywage', title: 'Daily Wage Calculator – Monthly to Hourly Pay', display: 'Daily Wage Calculator', cat: 'Money & Tax', Component: DailyWageTool },
  { id: 'eobi', title: 'EOBI Pension Calculator Pakistan – Monthly Estimate', display: 'EOBI Pension Calculator', cat: 'Money & Tax', Component: EobiTool },
  { id: 'gratuity', title: 'Gratuity Calculator Pakistan – Pay & Service Years', display: 'Gratuity Calculator', cat: 'Money & Tax', Component: GratuityTool },
  { id: 'providentfund', title: 'Provident Fund Calculator Pakistan – PF Balance', display: 'Provident Fund Calculator', cat: 'Money & Tax', Component: ProvidentFundTool },
  { id: 'retirement', title: 'Retirement Savings Calculator – Monthly Investment', display: 'Retirement Savings Calculator', cat: 'Money & Tax', Component: RetirementTool },
  { id: 'fuel', title: 'Fuel Cost Calculator Pakistan – Trip Cost', display: 'Trip Fuel Cost Calculator', cat: 'Utility', Component: FuelTool },
  { id: 'petrolprice', title: 'Petrol Price in Pakistan – Diesel Rate & Fuel Cost', display: 'Petrol & Diesel Prices in Pakistan', cat: 'Prices', Component: PetrolPriceTool },
  { id: 'electricity', title: 'Electricity Bill Calculator Pakistan – Cost by Unit', display: 'Electricity Bill Calculator', cat: 'Prices & Fuel', Component: ElectricityTool },
  { id: 'gasbill', title: 'Sui Gas Bill Calculator Pakistan – Usage in hm³', display: 'Sui Gas Bill Calculator', cat: 'Prices & Fuel', Component: GasTool },
  { id: 'gta6price', title: 'GTA 6 Price by Country – Standard & Ultimate', display: 'GTA 6 Price by Country', cat: 'Gaming', Component: Gta6PriceTool },
  { id: 'gta6download', title: 'GTA 6 Download Time Calculator – GB & Mbps', display: 'GTA 6 Download Time', cat: 'Gaming', Component: Gta6DownloadTool },
  { id: 'gta6countdown', title: 'GTA 6 Release Date & Unlock Times by Region', display: 'GTA 6 Release Times', cat: 'Gaming', Component: Gta6CountdownTool },
  { id: 'gta6pccheck', title: 'Can My PC Run GTA 6? Estimated Specs Checker', display: 'Can My PC Run GTA 6?', cat: 'Gaming', Component: Gta6PcCheckTool },
  { id: 'gta6totalcost', title: 'GTA 6 Cost Calculator – Console, Game & Extras', display: 'GTA 6 Total Cost Calculator', cat: 'Gaming', Component: Gta6TotalCostTool },
  { id: 'gta6preorder', title: 'GTA 6 Editions – Price & Pre-Order Bonuses', display: 'GTA 6 Edition Comparison', cat: 'Gaming', Component: Gta6PreorderTool },
  { id: 'gta6storage', title: 'GTA 6 Storage Checker – PS5 & Xbox Free Space', display: 'GTA 6 Storage Checker', cat: 'Gaming', Component: Gta6StorageTool },
  { id: 'gta6nztick', title: 'GTA 6 New Zealand Trick – Unlock Time Comparison', display: 'GTA 6 New Zealand Unlock Times', cat: 'Gaming', Component: Gta6NzTrickTool },
  { id: 'gta6pcdate', title: 'GTA 6 PC Release Date – Reports & Past Launches', display: 'GTA 6 PC Release Timeline', cat: 'Gaming', Component: Gta6PcDateTool },
  { id: 'heic', title: 'HEIC to JPG Converter – Free iPhone Photo Converter', display: 'HEIC to JPG Converter', cat: 'Files - private', Component: HeicTool },
  { id: 'webp', title: 'WebP to JPG Converter Online – Batch Images', display: 'WebP to JPG Converter', cat: 'Files - private', Component: WebpTool },
  { id: 'jpgtowebp', title: 'JPG to WebP Converter Online – Adjust Quality', display: 'JPG to WebP Converter', cat: 'Files - private', Component: JpgToWebpTool },
  { id: 'rentvsbuy', title: 'Rent vs Buy Calculator Pakistan – Compare Costs', display: 'Rent vs Buy Calculator', cat: 'Property', Component: RentVsBuyTool },
  { id: 'taxslab', title: 'FBR Salary Tax Slabs 2026–27 Pakistan – Check Rate', display: 'FBR Salary Tax Slabs 2026–27', cat: 'Tax & salary', Component: TaxSlabTool },
  { id: 'gold', title: 'Gold Rate in Pakistan – 24K & 22K per Tola or Gram', display: 'Gold Rate in Pakistan', cat: 'Prices', Component: GoldTool },
  { id: 'prizebond', title: 'Prize Bond Tax Calculator Pakistan – Net Winnings', display: 'Prize Bond Tax Calculator', cat: 'Prices', Component: PrizeBondTool },
  { id: 'jpgtopdf', title: 'JPG to PDF Converter – Combine Images into One PDF', display: 'JPG to PDF Converter', cat: 'Files - private', Component: JpgToPdfTool },
  { id: 'fuelavg', title: 'Fuel Average Calculator – km per Litre & Cost', display: 'Fuel Average Calculator', cat: 'Utility', Component: FuelAverageTool },
  { id: 'currency', title: 'USD to PKR Currency Converter – Exchange Rates', display: 'Currency Converter', cat: 'Prices', Component: CurrencyTool },
  { id: 'loanemi', title: 'Loan EMI Calculator – Monthly Payment & Interest', display: 'Loan EMI Calculator', cat: 'Finance - global', Component: LoanEmiTool },
  { id: 'mortgage', title: 'Mortgage Calculator – Payments & Affordability', display: 'Mortgage Calculator', cat: 'Finance - global', Component: MortgageTool },
  { id: 'qr', title: 'Free QR Code Generator – Wi-Fi, Links, PNG & SVG', display: 'QR Code Generator', cat: 'Tools - global', Component: QrTool },
  { id: 'bmi', title: 'Adult BMI Calculator – Body Mass Index & Weight', display: 'Adult BMI Calculator', cat: 'Health - global', Component: BmiTool },
  { id: 'age', title: 'Age Calculator by Date of Birth – Years & Months', display: 'Age Calculator', cat: 'Tools - global', Component: AgeTool },
  { id: 'percentage', title: 'Percentage Calculator – Change & Difference', display: 'Percentage Calculator', cat: 'Tools - global', Component: PercentageTool },
  { id: 'wordcounter', title: 'Word Counter – Characters, Sentences & Reading Time', display: 'Word & Character Counter', cat: 'Tools - global', Component: WordCounterTool },
  { id: 'typingtest', title: 'Typing Speed Test – WPM & Accuracy in 30 or 60 Sec', display: 'Typing Speed Test', cat: 'Tools - global', Component: TypingTestTool },
  { id: 'fraction', title: 'Fraction Calculator – Simplify & Show Steps', display: 'Fraction Calculator', cat: 'Everyday tools', Component: FractionTool },
  { id: 'factor', title: 'Factor Calculator – All Factors & Prime Factors', display: 'Factor Calculator', cat: 'Everyday tools', Component: FactorTool },
  { id: 'lcm', title: 'LCM Calculator – Least Common Multiple with Steps', display: 'LCM Calculator', cat: 'Everyday tools', Component: LcmTool },
  { id: 'password', title: 'Strong Password Generator – Random & Private', display: 'Password Generator', cat: 'Tools - global', Component: PasswordTool },
  { id: 'cgpa', title: 'CGPA Calculator – GPA, Grades & Credit Hours', display: 'CGPA Calculator', cat: 'Study - global', Component: CgpaTool },
  { id: 'pngtojpg', title: 'PNG to JPG Converter Online – Batch Images', display: 'PNG to JPG Converter', cat: 'Files - global', Component: PngToJpgTool },
  { id: 'pdftojpg', title: 'PDF to JPG Converter – Save Pages as Images or ZIP', display: 'PDF to JPG Converter', cat: 'Files - global', Component: PdfToJpgTool },
  { id: 'salarycalc', title: 'Net Salary Calculator Pakistan – Take-Home Pay', display: 'Take-Home Salary Calculator', cat: 'Finance - global', Component: SalaryCalcTool },
  { id: 'sip', title: 'SIP Calculator – Monthly, Step-Up & Lump Sum', display: 'SIP Calculator', cat: 'Finance - India/global', Component: SipTool },
  { id: 'datecalc', title: 'Days Between Dates Calculator – Add or Subtract Days', display: 'Date Calculator', cat: 'Tools - global', Component: DateCalcTool },
  { id: 'areacalc', title: 'Area & Perimeter Calculator – 8 Shapes', display: 'Area & Perimeter Calculator', cat: 'Tools - global', Component: AreaCalcTool },
  { id: 'homeloan', title: 'Home Loan EMI Calculator – Payments & Borrowing', display: 'Home Loan Calculator', cat: 'Finance - global', Component: HomeLoanTool },
  { id: 'unitconv', title: 'Unit Converter – Length, Weight & Temperature', display: 'Unit Converter', cat: 'Tools - global', Component: UnitConverterTool },
  { id: 'love', title: 'Love Calculator by Name – Fun Match Percentage', display: 'Love Calculator', cat: 'Fun - global', Component: LoveTool },
  { id: 'attendance', title: 'Attendance Calculator – Classes Needed for 75%', display: 'Attendance Calculator', cat: 'Study - global', Component: AttendanceTool },
  { id: 'carloan', title: 'Car Loan EMI Calculator – Monthly Payment & Fees', display: 'Car Loan Calculator', cat: 'Finance - global', Component: CarLoanTool },
  { id: 'htmltovideo', title: 'HTML to Video Converter – HTML to MP4 or WebM', display: 'HTML to Video Converter', cat: 'Files & converters', Component: HtmlToVideoTool },
  { id: 'whatsmyip', title: 'What Is My IP Address? Public IP, Location & ISP', display: 'What Is My IP Address?', cat: 'Everyday tools', Component: WhatsMyIpTool },
];
// Attach SEO data (slug, description, FAQs) from the single source in seo-data.js.
// No tool component, formula or rate is changed here.
TOOLS.forEach((t) => { const s = SEO_BY_ID[t.id]; if (s) { t.slug = s.slug; t.desc = s.desc; t.faqs = s.faqs; } });

// Home-page grouping: every tool sits in exactly one category; Most Popular is a
// Home page FAQs, shown in the accordion and as FAQ schema (same three answers).
const HOME_FAQS = [['Are the tools free?', 'Yes. All 64 tools are free and no sign-up is needed.'], ['Does my data leave my device?', 'Calculator inputs and file conversions stay in your browser. Online features such as IP lookup, analytics and feedback use network requests.'], ['Are tax results official?', 'No. Tax, bill and fuel results are estimates. Confirm official rates before a financial decision.']];

// shortcut list (Trends evidence: JPG to PDF, loan, age, BMI, mortgage strongest
// worldwide; Marla/PTA/currency strongest in Pakistan). Category names are generic
// on purpose - no country name in any category label. No tool, rate or formula
// is changed here - only how the home page lists them.
const BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
const CATEGORIES = [
  { name: 'Home & Property', ids: ['marla', 'kanal', 'plotsize', 'plotprice', 'rentvsbuy', 'areacalc'] },
  { name: 'Money & Tax', ids: ['salarytax', 'bps', 'pta', 'freelancer', 'taxslab', 'zakat', 'tokentax', 'dailywage', 'eobi', 'gratuity', 'providentfund', 'retirement', 'loanemi', 'mortgage', 'homeloan', 'carloan', 'sip', 'salarycalc'] },
  { name: 'Prices & Fuel', ids: ['gold', 'prizebond', 'currency', 'fuel', 'petrolprice', 'fuelavg', 'electricity', 'gasbill'] },
  { name: 'Files & converters', ids: ['jpgtopdf', 'pdftojpg', 'pngtojpg', 'heic', 'webp', 'jpgtowebp', 'qr', 'unitconv', 'htmltovideo'] },
  { name: 'Everyday tools', ids: ['age', 'bmi', 'percentage', 'wordcounter', 'datecalc', 'password', 'cgpa', 'attendance', 'whatsmyip', 'typingtest', 'fraction', 'factor', 'lcm'] },
  { name: 'Fun & Entertainment', ids: ['love'] },
  { name: 'Gaming', ids: ['gta6price', 'gta6download', 'gta6countdown', 'gta6pccheck', 'gta6totalcost', 'gta6preorder', 'gta6storage', 'gta6nztick', 'gta6pcdate'] },
].map((c) => ({ name: c.name, tools: c.ids.map((id) => BY_ID[id]).filter(Boolean) }));
// One real photo per category - shown as a wide banner at the top of the
// category when it is opened, and as a slim banner on tool pages (see
// CAT_ALT below). Photos live in public/images/ (see CREDITS.md there);
// none is hotlinked or AI-made. Tool cards themselves are text-only.
const CAT_IMAGE = {
  'Home & Property': '/images/home-property.webp',
  'Money & Tax': '/images/money-tax.webp',
  'Prices & Fuel': '/images/prices-fuel.webp',
  'Files & converters': '/images/files-converters.webp',
  'Everyday tools': '/images/everyday-tools.webp',
  'Fun & Entertainment': '/images/fun-entertainment.webp',
  'Gaming': '/images/gaming.webp',
};
const CAT_ALT = {
  'Home & Property': 'A modern house exterior',
  'Money & Tax': 'A calculator with coins on a desk',
  'Prices & Fuel': 'Fuel pumps at a petrol station at night',
  'Files & converters': 'Paperwork being scanned at a desk',
  'Everyday tools': 'A person writing in a notebook at a desk',
  'Fun & Entertainment': 'Three friends laughing together outdoors',
  'Gaming': 'A person playing a video game with a controller',
};
// One short human line per category, shown under the heading when the
// category is opened (TheCalculatorSite pattern).
const CAT_DESC = {
  'Home & Property': 'Marla, Kanal and plot sizes, work out your land and home numbers.',
  'Money & Tax': 'Tax, salary, loans and everyday money, worked out in seconds.',
  'Prices & Fuel': 'Gold, fuel and currency prices, and what a trip will cost.',
  'Files & converters': 'Convert files and images in your browser. Nothing is uploaded.',
  'Everyday tools': 'Age, BMI, words, dates and passwords, the small tools you use most.',
  'Fun & Entertainment': 'Just for fun, try it, then share it.',
  'Gaming': 'GTA 6 prices, downloads and release dates, all in one place.',
};
// One real photo per Most Popular tool, keyed by tool id (not category),
// so no photo repeats across cards. Wide 3:2 photo on top, title below.
const POPULAR_IMAGE = {
  jpgtopdf: { src: '/images/pop-jpgtopdf.webp', alt: 'A contract document with a fountain pen' },
  loanemi: { src: '/images/pop-loanemi.webp', alt: 'A calculator next to receipts and papers on a desk' },
  age: { src: '/images/pop-age.webp', alt: 'A first-birthday cake with a number 1 candle' },
  bmi: { src: '/images/pop-bmi.webp', alt: 'Feet on a bathroom weighing scale' },
  mortgage: { src: '/images/pop-mortgage.webp', alt: 'A hand holding house keys with a house-shaped keyring' },
  marla: { src: '/images/pop-marla.webp', alt: 'An empty plot of land in a neighbourhood' },
  pta: { src: '/images/pop-pta.webp', alt: 'A hand holding a smartphone' },
  currency: { src: '/images/pop-currency.webp', alt: 'Banknotes and coins from different countries' },
  gta6price: { src: '/images/pop-gta6.webp', alt: 'A man holding two game controllers in front of a TV' },
  htmltovideo: { src: '/images/pop-htmltovideo.webp', alt: 'Students editing video at a desk with monitors showing a timeline' },
};
// In dark mode the bright photos glare against the near-black page, so dim
// them slightly (hero, popular cards, banners, About photo).
const dimDark = (theme) => (theme.palette.mode === 'dark' ? 'brightness(0.88)' : 'none');
const ID_TO_CAT = {};
CATEGORIES.forEach((c) => c.tools.forEach((t) => { ID_TO_CAT[t.id] = c.name; }));
const POPULAR = ['marla', 'loanemi', 'currency', 'pta', 'age', 'htmltovideo'].map((id) => BY_ID[id]).filter(Boolean);
// Tiny pathname router - no new dependency. Trailing slashes are ignored.
// The query string and hash are stripped first: a link like
// /feedback/?tool=marla must route to the feedback page, not "not found".
function parseRoute(pathname) {
  const p = ((pathname.split(/[?#]/)[0] || '').replace(/\/+$/, '') || '/');
  if (p === '/') return { kind: 'home' };
  if (p === '/about') return { kind: 'about' };
  if (p === '/contact') return { kind: 'contact' };
  if (p === '/privacy') return { kind: 'privacy' };
  if (p === '/feedback') return { kind: 'feedback' };
  const m = p.match(/^\/tools\/([a-z0-9-]+)$/);
  if (m) return { kind: 'tool', slug: m[1] };
  return { kind: 'notfound' };
}

function setMetaTag(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute('name', name); document.head.appendChild(el); }
  el.setAttribute('content', content);
}
function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) { el = document.createElement('link'); el.setAttribute('rel', 'canonical'); document.head.appendChild(el); }
  el.setAttribute('href', href);
}
function setFaqJsonLd(faqs) {
  const old = document.getElementById('kalkio-faq-jsonld');
  if (old) old.remove();
  if (!faqs || !faqs.length) return;
  const script = document.createElement('script');
  script.id = 'kalkio-faq-jsonld'; script.type = 'application/ld+json';
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  document.head.appendChild(script);
}

// Use compact display labels on tool cards.
const TOOL_PROMPTS = {
  "marla": "Choose the square feet per Marla shown on your deed.",
  "kanal": "Choose a direction and enter the land area.",
  "plotsize": "Enter the length and width of your plot.",
  "plotprice": "Enter the plot area and asking price.",
  "salarytax": "Enter taxable pay or choose a sample salary.",
  "bps": "Choose your grade and pay stage to estimate take-home pay.",
  "pta": "Select a phone or enter its customs value.",
  "freelancer": "Enter your annual export income to estimate tax.",
  "zakat": "Enter your assets and debts to estimate Zakat.",
  "tokentax": "Choose your registration region and vehicle details.",
  "dailywage": "Enter a monthly wage to see daily and hourly pay.",
  "eobi": "Use your contribution history to estimate your pension.",
  "gratuity": "Enter your last wage and length of service.",
  "providentfund": "Adjust your contributions to project your balance.",
  "retirement": "Change the savings assumptions to compare projections.",
  "fuel": "Enter distance, mileage and the price per litre.",
  "petrolprice": "Choose litres to compare petrol and diesel costs.",
  "electricity": "Use the units on your bill for an estimate.",
  "gasbill": "Enter the billed volume to estimate gas charges.",
  "gta6price": "Choose a country to compare editions.",
  "gta6download": "Enter your connection speed to estimate download time.",
  "gta6countdown": "Choose a region to check the local unlock time.",
  "gta6pccheck": "Compare your hardware with estimated requirements.",
  "gta6totalcost": "Choose a console and edition to estimate total cost.",
  "gta6preorder": "Compare editions and their listed bonuses.",
  "gta6storage": "Check available space against the estimated install size.",
  "gta6nztick": "Compare local and New Zealand unlock times.",
  "gta6pcdate": "Review the estimated timeline for PC.",
  "heic": "Choose HEIC photos and save JPG copies.",
  "webp": "Choose WebP images to convert to JPG.",
  "jpgtowebp": "Set the quality, then choose JPG or PNG images.",
  "rentvsbuy": "Enter rent and property costs for the same period.",
  "taxslab": "Enter taxable salary to find your estimated slab.",
  "gold": "Choose purity and weight to estimate the metal value.",
  "prizebond": "Estimate tax on a prize. This does not check winning numbers.",
  "jpgtopdf": "Select photos in the order you want them in the PDF.",
  "fuelavg": "Enter kilometres driven and litres used.",
  "currency": "Choose two currencies and enter an amount.",
  "loanemi": "Enter the loan amount, rate and term.",
  "mortgage": "Choose a calculation and adjust the loan details.",
  "qr": "Choose a content type and enter what the code should contain.",
  "bmi": "Enter height and weight. BMI is a screening estimate, not a diagnosis.",
  "age": "Enter your birthday. Leave the second date blank for today.",
  "percentage": "Choose a calculation and enter two values.",
  "wordcounter": "Paste your text to see the counts.",
  "typingtest": "Type the passage below. The timer starts with your first key.",
  "fraction": "Enter two fractions and select an operation.",
  "factor": "Enter a positive whole number.",
  "lcm": "Enter two or three whole numbers.",
  "password": "Choose the length and characters. Keep the result private.",
  "cgpa": "Enter grades and credit hours for each course.",
  "pngtojpg": "Set the quality, then choose your PNG images.",
  "pdftojpg": "Select a PDF to save its pages as images.",
  "salarycalc": "Choose a tax method and enter your pay.",
  "sip": "Adjust the monthly investment and expected return.",
  "datecalc": "Choose a date calculation to begin.",
  "areacalc": "Choose a shape and enter its dimensions.",
  "homeloan": "Enter the price, down payment and loan terms.",
  "unitconv": "Pick a category, then choose the two units.",
  "love": "Enter two names for a just-for-fun score.",
  "attendance": "Enter classes held, classes attended and your target.",
  "carloan": "Enter the vehicle price and financing terms.",
  "htmltovideo": "Create an MP4 or WebM from your HTML.",
  "whatsmyip": "Check your public address and approximate network location."
};
const showTitle = (t) => (t?.display || t?.title || '').replace(' | ', ' · ');

// "Was this tool helpful?" vote on tool pages. The total Yes/No counts for
// each tool are stored on the server: counts only, nothing about the
// visitor (no name, email, IP, or location). The visitor's own choice is
// kept in their browser (localStorage) so one browser votes once per tool.
// If the count service is down, no count is shown and no number is
// invented: the buttons stay, and a failed vote says so plainly. A "No"
// points straight at the feedback form with the tool pre-filled.
function HelpfulVote({ toolId, go }) {
  const key = 'kalkio-helpful-' + toolId;
  const [vote, setVote] = useState(() => { try { return localStorage.getItem(key); } catch { return null; } });
  const [counts, setCounts] = useState(null);
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    let live = true;
    setCounts(null); setFailed(false); setSaving(false);
    fetch('/api/vote?slug=' + encodeURIComponent(toolId), { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => { if (live && d && typeof d.yes === 'number') setCounts({ yes: d.yes, no: d.no || 0 }); })
      .catch(() => {});
    return () => { live = false; };
  }, [toolId]);
  const pick = (v) => {
    setSaving(true); setFailed(false);
    fetch('/api/vote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: toolId, vote: v }) })
      .then((r) => r.json())
      .then((d) => {
        if (d && typeof d.yes === 'number') { try { localStorage.setItem(key, v); } catch (e) {} setCounts({ yes: d.yes, no: d.no || 0 }); setVote(v); }
        else setFailed(true);
      })
      .catch(() => setFailed(true))
      .finally(() => setSaving(false));
  };
  const countsLine = counts && (counts.yes + counts.no) > 0
    ? (<Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{counts.yes} found this helpful, {counts.no} did not.</Typography>)
    : null;
  if (vote === 'yes') return (<Box sx={{ mt: 2 }}><Typography variant="body2" color="text.secondary">Thanks - glad this tool helped.</Typography>{countsLine}</Box>);
  if (vote === 'no') return (<Box sx={{ mt: 2 }}><Typography variant="body2" color="text.secondary">Sorry it did not help. <Link href={`/feedback/?tool=${toolId}`} onClick={(e) => go(e, `/feedback/?tool=${toolId}`)} underline="hover">Tell us what went wrong</Link> - it goes to the Kalkio team by email.</Typography>{countsLine}</Box>);
  return (<Box sx={{ mt: 2 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
      <Typography variant="body2" color="text.secondary">Was this tool helpful?</Typography>
      <Button size="small" variant="outlined" disabled={saving} onClick={() => pick('yes')}>Yes, helpful</Button>
      <Button size="small" variant="outlined" disabled={saving} onClick={() => pick('no')}>No, needs work</Button>
    </Box>
    {countsLine}
    {failed && (<Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Your vote could not be saved. Please try again later.</Typography>)}
  </Box>);
}

// Feedback reminder: one small note after 5 minutes on the site, shown at
// most once per 30 days per browser, never after the visitor voted or sent
// feedback, and never on the feedback page itself. It sits at the bottom
// of the screen and never blocks the page: dismiss it or tap through to
// the feedback page. The timer lives in the app shell, so moving between
// tools (no page reload) does not restart it. Only the visitor's own
// browser storage is used to remember the first visit and the last show.
const REMIND_AFTER = 5 * 60 * 1000;
const REMIND_COOLDOWN = 30 * 24 * 60 * 60 * 1000;
function FeedbackReminder({ routeKind, navigate }) {
  const [open, setOpen] = useState(false);
  const firedRef = useRef(false);
  const kindRef = useRef(routeKind);
  kindRef.current = routeKind;
  useEffect(() => {
    const votedAnywhere = () => { try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('kalkio-helpful-') === 0) return true; } } catch (e) {} return false; };
    const feedbackSent = () => { try { return localStorage.getItem('kalkio-feedback-sent') === '1'; } catch (e) { return false; } };
    const shouldShow = () => {
      if (firedRef.current) return false;
      try { const s = localStorage.getItem('kalkio-feedback-reminder'); if (s) { const o = JSON.parse(s); if (o && o.shownAt && Date.now() - o.shownAt < REMIND_COOLDOWN) return false; } } catch (e) {}
      if (votedAnywhere() || feedbackSent()) return false;
      if (kindRef.current === 'feedback') return false;
      return true;
    };
    const fire = () => {
      if (!shouldShow() || document.hidden) return;
      firedRef.current = true;
      try { localStorage.setItem('kalkio-feedback-reminder', JSON.stringify({ shownAt: Date.now() })); } catch (e) {}
      setOpen(true);
    };
    let remaining = REMIND_AFTER;
    try {
      const first = localStorage.getItem('kalkio-first-seen');
      if (!first) localStorage.setItem('kalkio-first-seen', String(Date.now()));
      else { remaining = REMIND_AFTER - (Date.now() - parseInt(first, 10)); if (remaining < 2000) remaining = 2000; }
    } catch (e) {}
    const timer = setTimeout(fire, remaining);
    const onVis = () => { if (!document.hidden) fire(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  const close = () => setOpen(false);
  const giveFeedback = () => { setOpen(false); navigate('/feedback/'); };
  return (<Snackbar open={open} onClose={(_, reason) => { if (reason !== 'clickaway') close(); }} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} message="Spent a few minutes here? Tell us in a minute what helped, or what did not." action={<>
    <Button color="inherit" size="small" onClick={giveFeedback}>Give feedback</Button>
    <Button color="inherit" size="small" onClick={close}>Not now</Button>
    <IconButton size="small" color="inherit" aria-label="Dismiss" onClick={close}><CloseIcon fontSize="small" /></IconButton>
  </>} sx={{ mb: { xs: 9, sm: 2 } }} />);
}

// Feedback form: no backend, no account, no cost. The visitor's own email
// app opens with everything filled in, addressed to Sammy, and they just
// press Send. If no email app opens, the message is shown with a Copy
// button, so nothing is lost. Competitors do the same shape (a Contact page
// asking for the tool name and the numbers entered); Kalkio adds a floating
// button on every page and a pre-filled tool link from each tool page.
const FEEDBACK_EMAIL = 'sammykhanmalng@gmail.com';
function FeedbackForm() {
  const [kind, setKind] = useState(() => new URLSearchParams(window.location.search).has('tool') ? 'problem' : 'idea');
  const [toolId, setToolId] = useState(() => {
    try { const t = new URLSearchParams(window.location.search).get('tool'); return TOOLS.some((x) => x.id === t) ? t : 'site'; } catch { return 'site'; }
  });
  const [message, setMessage] = useState('');
  const [numbers, setNumbers] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(null); // { mailto, text }
  const [copied, setCopied] = useState(false);
  const tool = TOOLS.find((t) => t.id === toolId);
  const toolName = toolId === 'site' ? 'Whole site' : (showTitle(tool) || toolId);
  const toolUrl = tool ? 'https://kalkio.vercel.app/tools/' + tool.slug + '/' : 'https://kalkio.vercel.app/';
  const kindLabel = kind === 'idea' ? 'New tool idea' : kind === 'problem' ? 'Problem with a tool' : 'Something else';
  const send = () => {
    if (!message.trim()) { setError('Please write your message first.'); return; }
    setError('');
    const lines = ['Sent from the Kalkio website feedback form (https://kalkio.vercel.app/).', '', 'Kind: ' + kindLabel, 'Tool: ' + toolName + ' (' + toolUrl + ')'];
    if (numbers.trim()) lines.push('Numbers entered: ' + numbers.trim());
    lines.push('', message.trim());
    if (name.trim()) lines.push('', 'Name: ' + name.trim());
    if (email.trim()) lines.push('Email: ' + email.trim());
    const text = lines.join('\n');
    const mailto = 'mailto:' + FEEDBACK_EMAIL + '?subject=' + encodeURIComponent('[Kalkio feedback] ' + kindLabel + ' - ' + toolName) + '&body=' + encodeURIComponent(text);
    try { localStorage.setItem('kalkio-feedback-sent', '1'); } catch (e) {}
    setSent({ mailto, text });
    window.location.href = mailto;
  };
  if (sent) return (<>
    {error && <Typography role="status">{error}</Typography>}
    <Typography variant="body1" paragraph>Review the draft in your email app, then press Send.</Typography>
    <Typography variant="body2" color="text.secondary" paragraph>If it did not open, copy the message below and send it to {FEEDBACK_EMAIL} yourself.</Typography>
    <Box sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2, mb: 2, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}><Typography variant="body2">{sent.text}</Typography></Box>
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Button variant="outlined" onClick={async () => { if (await copyText(sent.text)) { setCopied(true); setTimeout(() => setCopied(false), 2000); } else setError("Select the draft above and copy it manually."); }}>{copied ? 'Copied' : 'Copy message'}</Button>
      <Button variant="outlined" component="a" href={sent.mailto}>Open your email app</Button>
      <Button variant="text" onClick={() => { setSent(null); setError(''); }}>Edit draft</Button>
    </Box>
  </>);
  return (<>
    <Typography variant="body2" color="text.secondary" gutterBottom>What is this about?</Typography>
    <ToggleButtonGroup value={kind} exclusive fullWidth onChange={(_, nv) => nv && setKind(nv)} sx={{ mb: 2, flexWrap: 'wrap' }}>
      <ToggleButton value="idea">New tool idea</ToggleButton><ToggleButton value="problem">Problem with a tool</ToggleButton><ToggleButton value="other">Something else</ToggleButton>
    </ToggleButtonGroup>
    <FormControl fullWidth sx={{ mb: 2 }}>
      <InputLabel id="feedback-tool-label">Which tool?</InputLabel>
      <Select labelId="feedback-tool-label" label="Which tool?" value={toolId} onChange={(e) => setToolId(e.target.value)}>
        <MenuItem value="site">Whole site</MenuItem>
        {TOOLS.map((t) => (<MenuItem key={t.id} value={t.id}>{showTitle(t)}</MenuItem>))}
      </Select>
    </FormControl>
    <TextField fullWidth multiline rows={5} label="Your idea or the problem" value={message} onChange={(e) => setMessage(e.target.value)} sx={{ mb: 2 }} />
    <TextField fullWidth label="The numbers you entered (optional)" value={numbers} onChange={(e) => setNumbers(e.target.value)} sx={{ mb: 2 }} helperText="If a result looks wrong, the numbers help us check it." />
    <TextField fullWidth label="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
    <TextField fullWidth label="Your email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} helperText="Only if you want a reply." />
    {error && <Typography variant="body2" color="error" sx={{ mb: 2 }}>{error}</Typography>}
    <Button fullWidth variant="contained" onClick={send}>Open email draft</Button>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>You can review the message in your email app before sending.</Typography>
  </>);
}

// A tool as a card (home grids, search results, related tools). Plain CSS grid
// on purpose: the installed MUI Grid is legacy v1 and ignores the `size` prop.
// Cards are text-only - the photo lives on the Most Popular cards, the
// category banner and the tool-page banner instead.
function ToolCard({ t, go, hideCat }) {
  return (<Card elevation={0} sx={{ height: '100%', transition: 'border-color .15s, box-shadow .15s', '&:hover, &:focus-within': { borderColor: 'primary.main', boxShadow: '0 5px 18px #0b514616' } }}>
    <CardContent component="a" href={`/tools/${t.slug}/`} onClick={(e) => go(e, `/tools/${t.slug}/`)} onMouseEnter={() => preloadTool(t.id)} onFocus={() => preloadTool(t.id)} sx={{ display: 'block', textDecoration: 'none', color: 'inherit', boxSizing: 'border-box', height: '100%' }}>
      <Typography fontWeight={500} sx={{ lineHeight: 1.35, overflowWrap: 'anywhere', fontWeight: 600 }}>{showTitle(t)}</Typography>
      {!hideCat && (<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{ID_TO_CAT[t.id] || t.cat}</Typography>)}
    </CardContent>
  </Card>);
}

function ToolGrid({ tools, go, mdCols = 3, hideCat }) {
  return (<Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${mdCols}, minmax(0, 1fr))` } }}>{tools.map((t) => (<ToolCard key={t.id} t={t} go={go} hideCat={hideCat} />))}</Box>);
}

const TASK_LABELS = {
  marla: ['Marla to square feet', 'Compare plot size standards'],
  loanemi: ['Loan payments', 'Estimate your monthly EMI'],
  currency: ['Currency converter', 'Convert dollars to rupees and more'],
  pta: ['PTA tax', 'Estimate tax by phone model'],
  age: ['Age calculator', 'Calculate age from a birth date'],
  htmltovideo: ['HTML to video', 'Record an animation as MP4 or WebM'],
};
function PopularCard({ t, go }) {
  const [name, hint] = TASK_LABELS[t.id] || [showTitle(t), t.cat];
  const path = '/tools/' + t.slug + '/';
  return <Card component="a" href={path} onClick={(e) => go(e, path)} elevation={0}
    onFocus={() => preloadTool(t.id)} onMouseEnter={() => preloadTool(t.id)}
    sx={{ display: 'flex', alignItems: 'center', gap: 1.75, p: 1.5, color: 'text.primary', textDecoration: 'none',
      '&:hover, &:focus-visible': { borderColor: 'primary.main', boxShadow: '0 6px 20px #0a5f5314' } }}>
    <Box component="img" alt="" loading="lazy" src={POPULAR_IMAGE[t.id].src} sx={{ width: 62, height: 62, objectFit: 'cover', borderRadius: '12px', filter: dimDark }} />
    <Box sx={{ flex: 1 }}>
      <Typography fontWeight={650}>{name}</Typography>
      <Typography variant="body2" color="text.secondary">{hint}</Typography>
    </Box>
    <Box aria-hidden="true" sx={{ color: 'primary.main', fontSize: 21 }}>→</Box>
  </Card>;
}

function PopularGrid({ tools, go }) {
  return (<Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' } }}>{tools.map((t) => (<PopularCard key={t.id} t={t} go={go} />))}</Box>);
}

export default function App({ mode = 'light', onToggleMode = () => {} }) {
  const theme = useTheme();
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname));
  const [revision, resetTool] = useState(0);
  const [q, setQ] = useState('');
  const [openCat, setOpenCat] = useState(null);
  const [saved, setSaved] = useState(() => {
    try {
      const ids = JSON.parse(localStorage.getItem('kalkio-saved-tools') || '[]');
      return Array.isArray(ids) ? [...new Set(ids.filter(id => typeof id === 'string' && Object.hasOwn(BY_ID, id)))] : [];
    } catch { return []; }
  });
  const [temporary, setTemporary] = useState(false);
  const toggleSave = id => {
    const next = saved.includes(id) ? saved.filter(i => i !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem('kalkio-saved-tools', JSON.stringify(next)); setTemporary(false); }
    catch { setTemporary(true); }
  };
  const [copiedLink, setCopiedLink] = useState('');
  const [manualLink, setManualLink] = useState('');
  // Refs so scroll fixes can find the open category accordion even from
  // handlers registered once (popstate): the header a click just opened,
  // and the category to return to on Back.
  const accordionRefs = useRef({});
  const openCatRef = useRef(null);
  useEffect(() => { openCatRef.current = openCat; }, [openCat]);
  // Navigating clears the search text, so a tool clicked from the search
  // results renders the tool at once instead of the results view.
  const navigate = (path) => { setQ(''); if (window.location.pathname !== path) { window.history.pushState(null, '', path); setRoute(parseRoute(path)); } window.scrollTo(0, 0); };
  const go = (e, path) => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button > 0) return; e.preventDefault(); navigate(path); };
  // Guide paragraphs can link to other tools with [[id|label]] tokens
  // (used by the salary-tax guide). Unknown ids render as plain text.
  const renderGuideText = (text) => {
    const parts = text.split(/\[\[([a-z0-9]+)\|([^\]]+)\]\]/);
    if (parts.length === 1) return text;
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      if (i % 3 === 0) { if (parts[i]) out.push(parts[i]); }
      else if (i % 3 === 1) { const label = parts[i + 1]; const t = TOOLS.find((x) => x.id === parts[i]); out.push(t ? (<Link key={i} href={`/tools/${t.slug}/`} onClick={(e) => go(e, `/tools/${t.slug}/`)}>{label}</Link>) : label); }
    }
    return out;
  };
  const query = q.trim().toLowerCase();
  const norm = (s) => s.toLowerCase().replace(/%/g, ' percentage ').replace(/[^a-z0-9]+/g, ' ').trim();
  const words = norm(query).split(' ').filter(Boolean);
  const aliases = {
  "marla": "marley sqft sq ft zameen gaj",
  "kanal": "kanal marlay sqft land",
  "plotsize": "zameen plot area feet dimensions",
  "plotprice": "zameen qeemat plot cost sqft",
  "salarytax": "income tax salary monthly annual deduction 2026 27",
  "bps": "government pay scale grade allowance",
  "pta": "mobile phone model iphone samsung duty registration",
  "freelancer": "export it receipts filer withholding",
  "zakat": "zakaat nisab sona chandi",
  "tokentax": "car bike motorcycle engine cc",
  "dailywage": "salary per day mazdoori dihadi pakistan",
  "eobi": "old age benefits retirement service",
  "gratuity": "end service benefit last salary",
  "providentfund": "pf employee employer contribution",
  "retirement": "pension future balance age",
  "fuel": "petrol diesel trip mileage distance",
  "petrolprice": "petrol diesel oil rate today qeemat litre",
  "electricity": "bijli bill units power wapda",
  "gasbill": "sui gas meter units hm3",
  "gta6price": "grand theft auto vi gta6 pakistan price usd",
  "gta6download": "gta6 speed internet hours",
  "gta6countdown": "gta6 countdown launch timezone",
  "gta6pccheck": "gta6 system requirements ram cpu gpu",
  "gta6totalcost": "gta6 game bundle budget ps5 xbox",
  "gta6preorder": "gta6 standard ultimate preorder",
  "gta6storage": "gta6 install size gb disk space",
  "gta6nztick": "gta6 nz time zones",
  "gta6pcdate": "gta6 windows launch date news",
  "heic": "heif jpeg apple image",
  "webp": "webp jpeg photo convert",
  "jpgtowebp": "jpeg png compress photo",
  "rentvsbuy": "house home rent mortgage property",
  "taxslab": "income tax bracket yearly",
  "gold": "sona sone ka rate today price 10 gram",
  "prizebond": "filer non filer prize deduction",
  "jpgtopdf": "jpeg photo image png merge",
  "fuelavg": "mileage kmpl petrol diesel car bike",
  "currency": "dollar rupee exchange rate riyal dirham pound euro",
  "loanemi": "qist installment instalment bank loan",
  "mortgage": "house home monthly payment",
  "qr": "qrcode wifi url contact vcard",
  "bmi": "kg height weight pounds feet",
  "age": "umar date of birth dob birthday days",
  "percentage": "percent marks increase decrease",
  "wordcounter": "letters count text spaces",
  "typingtest": "words per minute keyboard",
  "fraction": "mixed number add divide multiply subtract",
  "factor": "factorization factorisation divisors",
  "lcm": "lowest common multiple gcd",
  "password": "secure random symbols",
  "cgpa": "gpa marks semester grade points 4 5 10",
  "pngtojpg": "png jpeg photo",
  "pdftojpg": "pdf jpeg image pages",
  "salarycalc": "net pay gross salary after tax",
  "sip": "investment mutual fund goal returns",
  "datecalc": "date difference days weekday duration",
  "areacalc": "room length width circle rectangle triangle",
  "homeloan": "house installment mortgage interest",
  "unitconv": "kg lb feet cm inches celsius fahrenheit miles km",
  "love": "compatibility couple names",
  "attendance": "class bunk lecture target percentage",
  "carloan": "auto vehicle financing installment interest",
  "htmltovideo": "html css animation record export",
  "whatsmyip": "ip lookup network internet provider"
};
  const searchResults = words.length ? TOOLS.filter((t) => {
    const terms = norm([t.title, t.display, t.slug, t.cat, ID_TO_CAT[t.id], aliases[t.id]].join(' '));
    return words.every((word) => terms.includes(word));
  }) : [];

  useEffect(() => {
    const onPop = () => { setQ(''); const p = parseRoute(window.location.pathname); setRoute(p); if (p.kind === 'home' && openCatRef.current) setTimeout(() => accordionRefs.current[openCatRef.current]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Keep the browser chrome (theme-color) in step with the mode.
  useEffect(() => {
    setMetaTag('theme-color', theme.palette.background.default);
  }, [theme]);

  // Once the home page is idle, preload the Most Popular tools' chunks so
  // the first tool a visitor opens appears instantly. Only on the home page,
  // and only after the browser is idle, so the first paint is untouched.
  useEffect(() => {
    if (route.kind !== 'home') return;
    const preloadPopular = () => POPULAR.forEach((t) => preloadTool(t.id));
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadPopular, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preloadPopular, 2000);
    return () => clearTimeout(timer);
  }, [route.kind]);

  const cur = route.kind === 'tool' ? TOOLS.find((t) => t.slug === route.slug) : null;

  // Guide text loads on demand: the 8 core guides come from content.js, the
  // other 51 arrive as one small chunk the first time a tool page needs one.
  const [guideData, setGuide] = useState(null);
  const guide = cur && guideData?.id === cur.id ? guideData.sections : null;
  useEffect(() => {
    let alive = true;
    setGuide(null);
    if (cur) loadGuide(cur.id).then((g) => { if (alive) setGuide({ id: cur.id, sections: g }); }).catch(() => { if (alive) setGuide(null); });
    return () => { alive = false; };
  }, [cur]);

  // Per-route SEO: title, description, canonical and FAQ JSON-LD.
  useEffect(() => {
    setMetaTag('robots', (route.kind === 'notfound' || (route.kind === 'tool' && !cur)) ? 'noindex' : 'index, follow');
    if (route.kind === 'home') { document.title = HOME_TITLE; setMetaTag('description', HOME_DESC); setCanonical(BASE_URL + '/'); setFaqJsonLd(HOME_FAQS); }
    else if (route.kind === 'tool' && cur) { document.title = seoTitle(cur.title); setMetaTag('description', cur.desc); setCanonical(toolUrl(cur.slug)); setFaqJsonLd(cur.faqs); }
    else if (route.kind === 'about') { document.title = 'About | Kalkio'; setMetaTag('description', 'About Kalkio: 64 free calculators and converters that run in your browser. No sign-up, no accounts.'); setCanonical(pageUrl('/about/')); setFaqJsonLd(null); }
    else if (route.kind === 'contact') { document.title = 'Contact | Kalkio'; setMetaTag('description', 'Contact Kalkio by email. Tools run in your browser and no sign-up is needed.'); setCanonical(pageUrl('/contact/')); setFaqJsonLd(null); }
    else if (route.kind === 'privacy') { document.title = 'Privacy Policy | Kalkio'; setMetaTag('description', 'Kalkio privacy: tools run in your browser, file converters do not upload your files to a server, and no account is needed.'); setCanonical(pageUrl('/privacy/')); setFaqJsonLd(null); }
    else if (route.kind === 'feedback') { document.title = 'Feedback | Kalkio'; setMetaTag('description', 'Tell Kalkio your idea, report a problem with a tool, or suggest a new calculator. Every message goes to the Kalkio team by email.'); setCanonical(pageUrl('/feedback/')); setFaqJsonLd(null); }
    else { document.title = 'Tool not found | Kalkio'; setMetaTag('description', 'That tool does not exist on Kalkio. Browse all 64 free tools on the home page.'); setCanonical(BASE_URL + '/'); setFaqJsonLd(null); }
    const social = { title: document.title, description: document.querySelector('meta[name="description"]').content, url: document.querySelector('link[rel="canonical"]').href };
    Object.entries(social).forEach(([key, value]) => document.querySelector('meta[property="og:' + key + '"]')?.setAttribute('content', value));
    for (const key of ['title','description']) setMetaTag('twitter:' + key, social[key]);
  }, [route, cur]);

  // Footer category link: go home, open that category, scroll to it.
  const goCategory = (e, name) => {
    e.preventDefault();
    if (route.kind !== 'home' || q) navigate('/');
    setOpenCat(name);
    setTimeout(() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  const footer = (<Box component="footer" sx={{ mt: 6, pt: 4, pb: 2, borderTop: '1px solid', borderColor: 'divider' }}>
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: '2fr 1fr 1fr 1fr 1.5fr' } }}>
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Box component="img" src={mode === 'dark' ? '/logo-dark.svg' : '/logo.svg'} alt="Kalkio" sx={{ height: 28, width: 'auto', display: 'block' }} />
        </Box>
        <Typography variant="body2" color="text.secondary">Free calculators and converters. No sign-up.</Typography>
      </Box>
      <Box>
        <Typography variant="subtitle2" fontWeight={500} gutterBottom>Categories</Typography>
        {CATEGORIES.map((c) => (<Typography key={c.name} aria-pressed={openCat === c.name} variant="body2" sx={{ mb: 0.5 }}><Link href="/" onClick={(e) => goCategory(e, c.name)} underline="hover" color="text.secondary">{c.name}</Link></Typography>))}
      </Box>
      <Box>
        <Typography variant="subtitle2" fontWeight={500} gutterBottom>Kalkio</Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="/about/" onClick={(e) => go(e, '/about/')} underline="hover" color="text.secondary">About</Link></Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="/contact/" onClick={(e) => go(e, '/contact/')} underline="hover" color="text.secondary">Contact</Link></Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="/feedback/" onClick={(e) => go(e, '/feedback/')} underline="hover" color="text.secondary">Give feedback</Link></Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="/privacy/" onClick={(e) => go(e, '/privacy/')} underline="hover" color="text.secondary">Privacy Policy</Link></Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="/about/#photo-credits" underline="hover" color="text.secondary">Photo credits</Link></Typography>
      </Box>
      <Box>
        <Typography variant="subtitle2" fontWeight={500} gutterBottom>Our other sites</Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="https://techdealsgo.com/" target="_blank" rel="noopener noreferrer" underline="hover" color="text.secondary">TechDealsGo</Link> - Amazon deals and discounts</Typography>
        <Typography variant="body2" sx={{ mb: 0.5 }}><Link href="https://freeforall-offers.vercel.app/" target="_blank" rel="noopener noreferrer" underline="hover" color="text.secondary">FreeForAll</Link> - Free trials and offers</Typography>
      </Box>
      <Box>
        <Typography variant="subtitle2" fontWeight={500} gutterBottom>Contact</Typography>
        <Typography variant="body2"><Link href="mailto:sammykhanmalng@gmail.com" underline="hover" color="text.secondary">sammykhanmalng@gmail.com</Link></Typography>
      </Box>
    </Box>
    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>© 2026 Kalkio · Tax, bill and fuel results are estimates.</Typography>
  </Box>);

  const notFound = (<Box sx={{ maxWidth: 720, mx: 'auto', py: 6 }}>
    <Typography variant="h4" component="h1" fontWeight={500} gutterBottom>Tool not found</Typography>
    <Typography variant="body1" color="text.secondary" gutterBottom>That tool does not exist on Kalkio.</Typography>
    <Button variant="contained" component="a" href="/" onClick={(e) => go(e, '/')} sx={{ mt: 2 }}>Browse all tools</Button>
  </Box>);

  const staticPage = (title, children) => (<Box sx={{ maxWidth: 720, mx: 'auto', py: 4 }}>
    <Button startIcon={<ArrowBackIcon />} component="a" href="/" onClick={(e) => go(e, '/')} sx={{ mb: 2 }}>All tools</Button>
    <Typography variant="h4" component="h1" fontWeight={500} gutterBottom>{title}</Typography>
    {children}
  </Box>);

  // Sticky header: logo, search, nav, dark-mode toggle. The search filters
  // every tool; typing shows the matches as cards in the main content below.
  const header = (<AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider' }}>
    <Toolbar sx={{ gap: { xs: 1, md: 2 }, flexWrap: 'wrap', py: 1, width: '100%', maxWidth: 1200, mx: 'auto', boxSizing: 'border-box', minHeight: 56 }}>
      <Box component="a" href="/" onClick={(e) => go(e, '/')} sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'inherit' }}>
        <Box component="img" src={mode === 'dark' ? '/logo-dark.svg' : '/logo.svg'} alt="Kalkio" sx={{ height: 32, width: 'auto', display: 'block' }} />
      </Box>
      <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', order: { xs: 3, md: 2 }, flexBasis: { xs: '100%', md: 'auto' } }}>
        <TextField size="small" fullWidth sx={{ maxWidth: 520, '& .MuiOutlinedInput-root': { borderRadius: '14px' } }} placeholder="Search tools, e.g. gold rate or PDF" inputProps={{ 'aria-label': 'Search all tools' }} value={q} onKeyDown={(e) => { if (e.key === 'Escape') setQ(''); if (e.key === 'Enter' && !e.nativeEvent.isComposing && searchResults.length === 1) navigate('/tools/' + searchResults[0].slug + '/'); }} onChange={(e) => { setQ(e.target.value); window.scrollTo(0, 0); }} InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>), endAdornment: q ? (<InputAdornment position="end"><IconButton size="small" onClick={() => setQ('')} aria-label="Clear search"><CloseIcon fontSize="small" /></IconButton></InputAdornment>) : null }} />
      </Box>
      <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2.5, alignItems: 'center', order: 3 }}>
        <Link href="/" onClick={(e) => go(e, '/')} underline="hover" color="text.primary" fontWeight={500}>All tools</Link>
        <Link href="/about/" onClick={(e) => go(e, '/about/')} underline="hover" color="text.primary" fontWeight={500}>About</Link>
        <Link href="/contact/" onClick={(e) => go(e, '/contact/')} underline="hover" color="text.primary" fontWeight={500}>Contact</Link>
      </Box>
      <IconButton onClick={onToggleMode} aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={mode === 'dark' ? 'Light mode' : 'Dark mode'} sx={{ order: { xs: 2, md: 4 }, ml: { xs: 'auto', md: 0 } }}>
        {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
      </IconButton>
    </Toolbar>
  </AppBar>);

  const searchView = (<Box sx={{ py: 4 }}>
    <Typography variant="h4" component="h1" fontWeight={500} gutterBottom>Results for "{q.trim()}"</Typography>
    {searchResults.length === 0 ? (<>
      <Typography variant="body1" color="text.secondary" gutterBottom>Try a shorter search, such as PDF, loan or Marla.</Typography>
      <Typography variant="h6" component="h2" fontWeight={500} sx={{ mt: 3, mb: 2 }}>Try these popular tools</Typography>
      <PopularGrid tools={POPULAR} go={go} />
    </>) : (<ToolGrid tools={searchResults} go={go} />)}
  </Box>);

  const homeView = (<>
    <Box sx={{ my: { xs: 2, md: 4 }, p: { xs: 2.5, sm: 4, md: 5 }, borderRadius: '24px',
      color: '#fff', background: 'radial-gradient(ellipse at 100% 0%, #10796e, transparent 64%), linear-gradient(120deg,#092e36,#074a48)',
      display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' }, gap: { xs: 2.5, md: 5 }, alignItems: 'center' }}>
      <Box>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#98f5d9', mb: 1.5 }}>KALKIO</Typography>
        <Typography component="h1" sx={{ fontSize: { xs: '1.9rem', sm: '2.6rem', md: '3.1rem' }, lineHeight: 1.08, letterSpacing: '-0.04em', fontWeight: 750, maxWidth: 510 }}>64 free calculators and converters</Typography>
        <Typography sx={{ mt: 2, maxWidth: 460, color: '#dcf5ef', fontSize: { xs: 15, sm: 17 } }}>Check prices in Pakistan, plan a payment or convert a file without signing up.</Typography>
      </Box>
      <Box component="nav" aria-label="Quick links">
        <Typography component="h2" sx={{ fontWeight: 600, mb: 1.5 }}>Quick links</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 1.25 }}>
          {[[ 'gold', 'Gold price' ], [ 'petrolprice', 'Petrol price' ], [ 'salarytax', 'Salary tax' ], [ 'jpgtopdf', 'JPG to PDF' ]].map(([id, label]) => {
            const path = '/tools/' + BY_ID[id].slug + '/';
            return <Box component="a" key={id} href={path} onClick={(e) => go(e, path)}
              sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 0.5, minHeight: { xs: 52, md: 72 }, px: { xs: 1.25, sm: 2 }, borderRadius: '13px', bgcolor: '#f1fcf8', color: '#083d38', fontSize: { xs: 14, sm: 16 }, fontWeight: 650, textDecoration: 'none', '&:hover': { bgcolor: '#b9f6e4' }, '&:focus-visible': { outline: '3px solid #ffdf8a', outlineOffset: 2 } }}>
              {label}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </Box>;
          })}
        </Box>
      </Box>
    </Box>
    <Typography variant="body2" color="text.secondary" fontWeight={500} sx={{ mb: 1, textAlign: 'center' }}>Categories</Typography>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, pb: 1, mb: 1, justifyContent: 'center' }}>
      {CATEGORIES.map((c) => (<Button key={c.name} aria-pressed={openCat === c.name} variant={openCat === c.name ? 'contained' : 'outlined'} sx={{ borderRadius: 10, whiteSpace: 'nowrap', textTransform: 'none', fontWeight: 500 }} onClick={() => { setOpenCat(openCat === c.name ? null : c.name); requestAnimationFrame(() => accordionRefs.current[c.name]?.scrollIntoView({ block: 'start' })); }}>{c.name}</Button>))}
    </Box>
    {saved.length > 0 && <Box component="section" sx={{ my: 3 }}>
      <Typography variant="h6" component="h2" fontWeight={650} gutterBottom>Saved tools</Typography>
      <ToolGrid tools={saved.map(id => BY_ID[id])} go={go} />
    </Box>}
    <Typography variant="h5" component="h2" fontWeight={650} sx={{ mt: 3, mb: 2 }}>Featured tools</Typography>
    <PopularGrid tools={POPULAR} go={go} />
    <Box id="categories" sx={{ mt: 5, scrollMarginTop: { xs: '128px', md: '80px' } }}>
      <Typography variant="h5" component="h2" fontWeight={650} gutterBottom>Browse all tools</Typography>
      {CATEGORIES.map((c) => (<Accordion key={c.name} ref={(el) => { if (el) { accordionRefs.current[c.name] = el; } }} expanded={openCat === c.name} onChange={() => { const next = openCat === c.name ? null : c.name; setOpenCat(next); if (next) setTimeout(() => accordionRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350); }} sx={{ mb: 1, scrollMarginTop: { xs: '128px', md: '80px' } }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography fontWeight={500}>{c.name} <Typography component="span" variant="body2" color="text.secondary" fontWeight={400}>({c.tools.length} tool{c.tools.length === 1 ? '' : 's'})</Typography></Typography></AccordionSummary>
        <AccordionDetails>
          {openCat === c.name && (<>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{CAT_DESC[c.name]}</Typography>
            <Box component="img" src={CAT_IMAGE[c.name]} alt={CAT_ALT[c.name]} decoding="async" loading="lazy" sx={{ width: '100%', aspectRatio: '16 / 9', maxHeight: { xs: 100, md: 145 }, objectFit: 'cover', borderRadius: 2, display: 'block', mb: 2, filter: dimDark }} />
          </>)}
          <ToolGrid tools={c.tools} go={go} hideCat />
        </AccordionDetails>
      </Accordion>))}
    </Box>
    <Typography variant="h5" component="h2" fontWeight={500} sx={{ mt: 5 }} gutterBottom>Common questions</Typography>
    {HOME_FAQS.map(([q, a]) => (<Accordion key={q} sx={{ mb: 1 }}><AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography fontWeight={500}>{q}</Typography></AccordionSummary><AccordionDetails><Typography variant="body2" color="text.secondary">{a}</Typography></AccordionDetails></Accordion>))}
  </>);

  const toolView = cur && (<Box key={cur.id} sx={{
    maxWidth: cur.id === 'htmltovideo' ? 1100 : 780, mx: 'auto', pt: { xs: 1.5, sm: 2.5 },
    '& .MuiCard-root': { borderRadius: '18px', boxShadow: '0 4px 20px #0c403509', borderColor: 'divider' },
    '& .MuiToggleButtonGroup-root': { flexWrap: 'wrap', gap: 0.5, p: 0.5, borderRadius: '13px', bgcolor: 'action.hover', boxSizing: 'border-box' },
    '& .MuiToggleButtonGroup-root .MuiToggleButton-root': { flex: '1 1 auto', width:'auto', maxWidth:'100%', border: 0, borderRadius: '10px', margin: 0, minHeight: 44, py: 1, px: {xs:1,sm:1.5}, textTransform: 'none', fontWeight: 600, lineHeight: 1.3, color: 'text.secondary' },
    '& .MuiToggleButtonGroup-root .MuiToggleButton-root.Mui-selected': { bgcolor: 'primary.main', color: 'primary.contrastText' },
    '& .MuiTextField-root': { minWidth: 0 },
    '& input, & textarea, & button, & summary': { scrollMarginTop: 156 },
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.main' },
    '& .MuiCardContent-root': { p: { xs: 2, sm: 3 }, overflowWrap: 'anywhere', '&:last-child': { pb: { xs: 2, sm: 3 } } },
    '& .MuiCardContent-root > :first-child': { mt: 0 },
    '& .MuiButton-root': { textTransform: 'none', minHeight: 44, fontWeight: 600, borderRadius:'12px' },
    '& .MuiOutlinedInput-input': {fontSize:'1rem', fontVariantNumeric:'tabular-nums'},
    '& .MuiOutlinedInput-root:not(.Mui-error):not(.Mui-focused) .MuiOutlinedInput-notchedOutline': {borderColor: theme=>alpha(theme.palette.text.primary,0.46)},
    '& .MuiOutlinedInput-root': { borderRadius: '12px' },
    '& .MuiButtonBase-root:focus-visible, & summary:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 2 },
    '& details': { my: 1, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '13px', px: 2 },
    '& details[open]': { pb: 1.75 },
    '& summary': { cursor: 'pointer', fontSize: '0.94rem', fontWeight: 600, py: 1.6, color: 'text.primary' },
    '& summary::marker': { color: 'primary.main' },
    '& section p': { lineHeight: 1.65 },
    '& .MuiTableRow-root:first-of-type': { bgcolor: 'action.hover' } }}>
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 1 }}>
      <Link href="/" onClick={e=>go(e,'/')} underline="hover" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 600, fontSize: 14, minHeight: 32 }}><ArrowBackIcon sx={{ fontSize: 16 }}/>All tools</Link>
      <span aria-hidden="true">/</span><Link href="/#categories" onClick={e=>goCategory(e,ID_TO_CAT[cur.id])} underline="hover" variant="body2" color="text.secondary">{ID_TO_CAT[cur.id] || cur.cat}</Link>
    </Box>
    <Typography component="h1" sx={{ fontSize: { xs: '1.45rem', sm: '1.9rem' }, fontWeight: 740, letterSpacing: '-0.035em', lineHeight: 1.2 }}>{showTitle(cur).split(' · ')[0]}</Typography>
    <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:1, mb:1.5, mt:0.5}}>
      <Typography color="text.secondary" sx={{fontSize:15}}>{TOOL_PROMPTS[cur.id]}</Typography>
      {!['htmltovideo','jpgtopdf','heic','webp','jpgtowebp','pdftojpg','pngtojpg','whatsmyip','wordcounter','password','typingtest','qr','gta6pcdate'].includes(cur.id) &&
        <Button size="small" title="Restore starting values" onClick={()=>resetTool(v=>v+1)}>Reset</Button>}
    </Box>
    <Suspense fallback={<Card elevation={2} sx={{ borderRadius: 3 }}><CardContent sx={{ py: 5, textAlign: 'center' }}><CircularProgress /><Typography color="text.secondary" sx={{ mt: 1 }}>Loading…</Typography></CardContent></Card>}><cur.Component key={cur.id + revision} /></Suspense>
    {['salarytax','pta','zakat','tokentax','taxslab','freelancer','retirement','loanemi','eobi','bps','electricity','gasbill','gratuity','providentfund','sip','homeloan','mortgage','carloan','salarycalc','prizebond','rentvsbuy'].includes(cur.id) && <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Estimate only. Confirm rates and assumptions before you act.</Typography>}
    <Box component="nav" aria-label="Tool actions" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, alignItems: 'center', my: 1 }}>
      <Button variant={saved.includes(cur.id) ? 'outlined' : 'text'} aria-pressed={saved.includes(cur.id)} onClick={() => toggleSave(cur.id)}>{saved.includes(cur.id) ? '★ Saved' : '☆ Save tool'}</Button>
      <Button onClick={async () => {
        const url = toolUrl(cur.slug);
        if (await copyText(url)) { setManualLink(''); setCopiedLink(cur.id); setTimeout(() => setCopiedLink(''), 1800); }
        else setManualLink(url);
      }}>{copiedLink === cur.id ? 'Link copied' : 'Copy link'}</Button>
      <Button component="a" href={`https://wa.me/?text=${encodeURIComponent(showTitle(cur) + ' ' + toolUrl(cur.slug))}`} target="_blank" rel="noopener noreferrer" startIcon={<WhatsAppIcon />}>Share</Button>
    </Box>
    {temporary && <Typography role="status">Saved tools are available only until this page reloads.</Typography>}
    {manualLink === toolUrl(cur.slug) && <TextField label="Copy this link" fullWidth value={manualLink} inputProps={{ readOnly: true }} onFocus={e => e.target.select()} sx={{ mb: 2 }} />}
    <details>
      <summary>How to use this tool</summary>
      <Typography sx={{ mb: 1 }}>{cur.desc}</Typography>
      <Typography color="text.secondary">{TOOL_CONTEXT[cur.id].tip}</Typography>
    {cur.id === 'marla' && (<>
      <Box sx={{ bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.12), borderRadius: 2, p: 2, mt: 2 }}><Typography variant="body2">225 sq ft is common in housing societies like DHA and Bahria Town. 250 sq ft is the CDA Islamabad standard. 272.25 sq ft is the revenue-record Marla. Confirm from your plot documents which one applies to you.</Typography></Box>
      <Accordion sx={{ mt: 2 }}><AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography fontWeight={500}>How it works</Typography></AccordionSummary><AccordionDetails><Typography variant="body2" color="text.secondary">Square feet = Marla × sq ft per Marla. Square yards = square feet ÷ 9. Square metres = square feet ÷ 10.7639. Kanal = Marla ÷ 20. Acre = Marla ÷ 160.</Typography></AccordionDetails></Accordion>
      <Accordion><AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography fontWeight={500}>225 vs 250 vs 272.25 - quick table</Typography></AccordionSummary><AccordionDetails><Box sx={{ overflowX: 'auto' }}><Table size="small" sx={{ minWidth: 480 }}><TableBody>{[[1, 225, 250, 272.25], [5, 1125, 1250, 1361.25], [10, 2250, 2500, 2722.5], [20, 4500, 5000, 5445]].map(([m, a, b, c]) => (<TableRow key={m}><TableCell>{m === 20 ? '20 = 1 Kanal' : `${m} Marla`}</TableCell><TableCell>{fmt(a)}</TableCell><TableCell>{fmt(b)}</TableCell><TableCell>{fmt(c)}</TableCell></TableRow>))}</TableBody></Table></Box></AccordionDetails></Accordion>
    </>)}
    {guide && (<Box component="section" id="tool-guide" tabIndex={-1} sx={{ mt: 1, scrollMarginTop: 140 }} onFocus={e => { if (e.target === e.currentTarget) e.target.scrollIntoView({block: "start"}); }}>
      <Typography variant="overline" color="text.secondary">Guide updated {['gold','petrolprice','age','htmltovideo'].includes(cur.id) ? '13 Dec 2026' : CONTENT_UPDATED}</Typography>{guide.map((s) => (<Box key={s.h} sx={{ mb: 3 }}>
      <Typography variant="h5" component="h2" fontWeight={500} gutterBottom>{s.h}</Typography>
      {s.p.map((para, i) => (<Typography key={i} variant="body1" color="text.secondary" paragraph>{renderGuideText(para)}</Typography>))}
      {s.table && (<Box sx={{ overflowX: 'auto' }}><Table size="small" sx={{ minWidth: Math.max(320, s.table.head.length * 130) }}><TableBody><TableRow>{s.table.head.map((c) => (<TableCell key={c} sx={{ fontWeight: 700 }}>{c}</TableCell>))}</TableRow>{s.table.rows.map((r, ri) => (<TableRow key={ri}>{r.map((c, ci) => (<TableCell key={ci}>{c}</TableCell>))}</TableRow>))}</TableBody></Table></Box>)}
    </Box>))}</Box>)}
    </details>
    <details><summary>Common questions</summary>
      {cur.faqs?.map(([question, answer]) => <Box key={question} sx={{ mb: 1.5 }}>
        <Typography component="h3" fontSize="1rem" fontWeight={600}>{question}</Typography>
        <Typography color="text.secondary">{answer}</Typography>
      </Box>)}
    </details>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 1, mb: 3 }}>
      <HelpfulVote key={cur.id} toolId={cur.id} go={go} />
      <Link variant="body2" href={`/feedback/?tool=${cur.id}`} onClick={(e) => go(e, `/feedback/?tool=${cur.id}`)}>Report a problem</Link>
    </Box>
    <Typography variant="subtitle1" component="h2" fontWeight={650} gutterBottom>Related tools</Typography>
    <Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3,minmax(0,1fr))' } }}>
      {TOOL_CONTEXT[cur.id].related.map(id => <Button variant="outlined" key={id} component="a" href={`/tools/${BY_ID[id].slug}/`} onClick={e=>go(e,`/tools/${BY_ID[id].slug}/`)} sx={{ fontSize: 14, p: 1.25, borderColor: 'divider', bgcolor: 'background.paper' }}>{showTitle(BY_ID[id]).split(' · ')[0]}</Button>)}
    </Box>
  </Box>);

  const aboutView = staticPage('About Kalkio', (<>
    <Box component="img" src="/images/about.webp" alt="A bright home office desk with a laptop" sx={{ width: '100%', height: { xs: 180, md: 260 }, objectFit: 'cover', objectPosition: 'center', borderRadius: 3, display: 'block', mb: 3, filter: dimDark }} />
    <Typography variant="body1" paragraph>Kalkio is a collection of 64 free calculators and converters, covering property, tax and salary, prices, finance, files and everyday calculations.</Typography>
    <Typography variant="body1" paragraph>How to use it: search for a tool or browse a category, enter your numbers, and the result appears straight away. There is nothing to install and no account to create.</Typography>
    <Typography variant="body1" paragraph>Every tool runs in the visitor’s browser - no login and no sign-up. File converters also run fully in the browser, so your files never leave your device. We use Google Analytics to measure visits. Feedback messages are sent to the Kalkio team.</Typography>
    <Typography variant="body1" paragraph>The tools cover everyday needs for anyone, anywhere: loan EMI, retirement and savings, age and BMI, typing speed, fractions and factors, file converters, QR codes, and GTA 6 prices and release dates - plus Pakistan-specific tools such as Marla and Kanal, salary tax, Zakat, PTA tax, and petrol and gold prices.</Typography>
    <Typography variant="h5" component="h2" fontWeight={500} gutterBottom sx={{ mt: 4 }}>Why Kalkio</Typography>
    <Typography variant="body1" paragraph><b>Free, forever.</b> All 64 tools are free - no trial, no paywall, no hidden charge.</Typography>
    <Typography variant="body1" paragraph><b>No sign-up.</b> No account, no email, nothing to remember - open a tool and use it.</Typography>
    <Typography variant="body1" paragraph><b>Private by design.</b> Every tool runs in your browser. Calculations and file conversions run locally. Features such as IP lookup require a network request.</Typography>
    <Typography variant="body1" paragraph><b>Checking a result.</b> Compare the example in the guide with your own inputs. If a price differs, check its source and effective date. Use Report it by email to send us a correction.</Typography>
    <Typography variant="body1" paragraph><b>Fast and simple.</b> Type your numbers and the answer appears straight away - no waiting, no clutter.</Typography>
    <Typography variant="body1" paragraph><b>For everyone, everywhere.</b> Everyday tools for anyone, plus Pakistan-specific tools like Marla, salary tax and PTA tax.</Typography>
    <Typography variant="body1" paragraph>Tax, bill and fuel results are estimates - confirm official rates before a financial decision.</Typography>
    <Typography variant="body1" paragraph>Kalkio is made by the same team behind <Link href="https://techdealsgo.com/" target="_blank" rel="noopener noreferrer">TechDealsGo</Link>, a site for Amazon deals and discounts, and <Link href="https://freeforall-offers.vercel.app/" target="_blank" rel="noopener noreferrer">FreeForAll</Link>, a site for free trials and offers.</Typography>
    <Typography variant="body1" paragraph>Questions or a tool to suggest? <Link href="/feedback/" onClick={(e) => go(e, '/feedback/')}>Tell us on the feedback page</Link> or email <Link href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</Link>.</Typography>
    <Typography id="photo-credits" variant="h5" component="h2" fontWeight={500} gutterBottom sx={{ mt: 4 }}>Photo credits</Typography>
    <Typography variant="body2" color="text.secondary" paragraph>Photos on this site are real photographs. The fun and gaming photos, the gaming-controllers photo and the calculator-and-receipts photo are public domain. The photos below are shared under Creative Commons licences, credited here as the licences require:</Typography>
    <Typography variant="body2" color="text.secondary" paragraph>Calculator (home page), Hayden Schiff, <Link href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</Link>. Contract and pen, Blogtrepreneur, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>. First-birthday cake, JIP, <Link href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</Link>. Bathroom scale, Frank C. Müller, <Link href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</Link>. House keys, Shixart1985, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>. Empty plot of land, Kambai Akau, <Link href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</Link>. Hand holding a phone, Santeri Viinamäki, <Link href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</Link>. Banknotes and coins, Santeri Viinamäki, <Link href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</Link>. Video editing, Faculty of Dramatic Arts in Belgrade, <Link href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</Link>. Home office (this page), Shixart1985, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>. Modern house exterior, Shixart1985, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>. Calculator with coins, Images of Money, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>. Petrol station at night, Harrison Keely, <Link href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</Link>. Scanning documents, NAVFAC, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>. Writing in a notebook, Shixart1985, <Link href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</Link>.</Typography>
  </>));
  const contactView = staticPage('Contact Kalkio', (<>
    <Typography variant="body1" paragraph>For a calculation issue, include the tool link, an example with made-up numbers and the result you expected. For a display issue, include your browser and device.</Typography>
    <Typography variant="body1" paragraph>Questions about Kalkio? Email us at <Link href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</Link>.</Typography>
    <Typography variant="body1" paragraph>Have an idea or found a problem? <Link href="/feedback/" onClick={(e) => go(e, '/feedback/')}>Send feedback</Link> - it goes to the same inbox by email.</Typography>
    <Typography variant="body1" paragraph>Tools run in your browser and no sign-up is needed, so there is no account to recover.</Typography>
  </>));
  const privacyView = staticPage('Privacy Policy', (<>
    <Typography variant="body1" paragraph>The tools on Kalkio run in your browser. They do not ask you to create an account, and they do not send your calculator inputs to a server.</Typography>
    <Typography variant="body1" paragraph>Kalkio uses Google Analytics to measure site visits. IP lookup contacts an external service, and submitting feedback sends your message to the Kalkio team.</Typography>
    <Typography variant="body1" paragraph>Save tool stores tool names on this browser only. Select Saved on a tool to remove it. Saving a tool does not save your entries or results.</Typography>
    <Typography variant="body1" paragraph>Helpful votes: under each tool you can answer Yes or No to "Was this tool helpful?". Only the total Yes and No counts for each tool are stored on a server. No name, email, address, or location is stored with a vote, and a vote cannot be traced back to you.</Typography>
    <Typography variant="body1" paragraph>Feedback reminder: if you stay on the site for a few minutes without voting or sending feedback, a small reminder may appear once. It uses only your own browser's storage to remember that it was shown, for 30 days. It never appears again once you vote or send feedback, and you can dismiss it. It never blocks the page.</Typography>
    <Typography variant="body1" paragraph>File converters (HEIC, WebP, PNG, JPG and PDF) also run fully in the browser - your files are never uploaded to a server.</Typography>
    <Typography variant="body1" paragraph>Passwords and QR codes are generated locally on your device and never sent anywhere.</Typography>
    <Typography variant="body1" paragraph>Tax, bill and fuel results are estimates. Confirm official rates before a financial decision.</Typography>
    <Typography variant="body1" paragraph>Questions about this policy: <Link href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</Link>.</Typography>
  </>));
  const feedbackView = staticPage('Give feedback', (<>
    <Typography variant="body1" paragraph>Choose a tool and describe what happened. Review the draft in your email app and press Send. Leave out passwords, account numbers and personal documents.</Typography>
    <FeedbackForm />
    <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>Prefer email? Write to <Link href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</Link> and put the tool name in the subject line.</Typography>
  </>));

  return (<>
    <CssBaseline />
    <a href="#main-content" className="skip-link">Skip to main content</a>
    {header}
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 4, overflowX: 'clip' }}>
      <Container maxWidth="lg">
        <Box component="main" id="main-content" tabIndex={-1} sx={{scrollMarginTop:150}}>
          {query && searchView}
          <Box hidden={!!query}>
          {route.kind === 'home' ? homeView
            : route.kind === 'tool' && cur ? toolView
            : route.kind === 'tool' && !cur ? notFound
            : route.kind === 'notfound' ? notFound
            : route.kind === 'about' ? aboutView
            : route.kind === 'contact' ? contactView
            : route.kind === 'privacy' ? privacyView
            : route.kind === 'feedback' ? feedbackView
            : notFound}
          </Box>
          {cur && !query ? <Box component="footer" sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap', mt: 4, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            {['All tools','About','Contact','Privacy','Feedback'].map((label,i) => {
              const path = i ? '/' + label.toLowerCase() + '/' : '/';
              return <Link key={path} href={path} onClick={e => go(e,path)} variant="body2" color="text.secondary" underline="hover">{label}</Link>;
            })}
          </Box> : footer}
        </Box>
      </Container>
    </Box>
    {route.kind !== 'tool' && route.kind !== 'feedback' && (<Fab variant="extended" color="primary" aria-label="Give feedback" onClick={() => navigate(route.kind === 'tool' && cur ? `/feedback/?tool=${cur.id}` : '/feedback/')} sx={{ position: 'fixed', bottom: 16, right: 16, zIndex: 1200, display: { xs: 'none', md: 'inline-flex' } }}>
      <FeedbackIcon sx={{ mr: 1 }} /> Feedback
    </Fab>)}
    {route.kind !== 'tool' && <FeedbackReminder routeKind={route.kind} navigate={navigate} />}
  </>);
}
