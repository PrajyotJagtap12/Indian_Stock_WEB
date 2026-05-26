/**
 * Company logo mappings for Indian stocks
 * Maps NSE/BSE symbols to company logo URLs (using fallback initials if unavailable)
 */

export const COMPANY_LOGOS: Record<string, {
  name: string;
  initials: string;
  color: string;
}> = {
  'NSE:RELIANCE': { name: 'Reliance Industries', initials: 'RI', color: '#1f2937' },
  'NSE:TCS': { name: 'Tata Consultancy Services', initials: 'TC', color: '#0369a1' },
  'NSE:HDFCBANK': { name: 'HDFC Bank', initials: 'HB', color: '#dc2626' },
  'NSE:INFY': { name: 'Infosys', initials: 'IF', color: '#0066cc' },
  'NSE:ICICIBANK': { name: 'ICICI Bank', initials: 'IB', color: '#1e40af' },
  'NSE:SBIN': { name: 'State Bank of India', initials: 'SB', color: '#0f766e' },
  'NSE:WIPRO': { name: 'Wipro', initials: 'WI', color: '#6366f1' },
  'NSE:LT': { name: 'Larsen & Toubro', initials: 'LT', color: '#059669' },
  'NSE:MARUTI': { name: 'Maruti Suzuki', initials: 'MS', color: '#ea580c' },
  'NSE:HCLTECH': { name: 'HCL Technologies', initials: 'HT', color: '#2563eb' },
  'NSE:KOTAKBANK': { name: 'Kotak Mahindra Bank', initials: 'KM', color: '#7c2d12' },
  'NSE:AXISBANK': { name: 'Axis Bank', initials: 'AB', color: '#be185d' },
  'NSE:BAJFINANCE': { name: 'Bajaj Finance', initials: 'BF', color: '#166534' },
  'NSE:BAJAJFINSV': { name: 'Bajaj Finserv', initials: 'BFS', color: '#be123c' },
  'NSE:HDFC': { name: 'HDFC', initials: 'HD', color: '#b91c1c' },
  'NSE:ASIANPAINT': { name: 'Asian Paints', initials: 'AP', color: '#c026d3' },
  'NSE:BHARTIARTL': { name: 'Bharti Airtel', initials: 'BA', color: '#dc2626' },
  'NSE:JSWSTEEL': { name: 'JSW Steel', initials: 'JS', color: '#1e3a8a' },
  'NSE:INDIGO': { name: 'IndiGo', initials: 'IG', color: '#4f46e5' },
  'NSE:TECHM': { name: 'Tech Mahindra', initials: 'TM', color: '#0891b2' },
  'NSE:POWERGRID': { name: 'Power Grid', initials: 'PG', color: '#15803d' },
  'NSE:SBICARD': { name: 'SBI Card', initials: 'SC', color: '#1e40af' },
  'NSE:SUNPHARMA': { name: 'Sun Pharma', initials: 'SP', color: '#9333ea' },
  'NSE:GAIL': { name: 'GAIL (India)', initials: 'GA', color: '#0369a1' },
  'NSE:HEROMOTOCO': { name: 'Hero MotoCorp', initials: 'HM', color: '#dc2626' },
  'NSE:NESTLEIND': { name: 'Nestlé India', initials: 'NI', color: '#7c3aed' },
  'NSE:UNILEVER': { name: 'Unilever India', initials: 'UI', color: '#1e40af' },
  'NSE:TITAN': { name: 'Titan Company', initials: 'TC', color: '#d97706' },
  'NSE:ADANIGREEN': { name: 'Adani Green Energy', initials: 'AG', color: '#16a34a' },
  'NSE:ADANITRANS': { name: 'Adani Transmission', initials: 'AT', color: '#2563eb' },
  'NSE:ADANIPOWER': { name: 'Adani Power', initials: 'AP', color: '#1e40af' },
  'NSE:APOLLOHSP': { name: 'Apollo Hospitals', initials: 'AH', color: '#dc2626' },
  'NSE:CIPLA': { name: 'Cipla', initials: 'CI', color: '#1e40af' },
  'NSE:DRREDDY': { name: 'Dr. Reddy\'s', initials: 'DR', color: '#7c3aed' },
  'NSE:EICHERMOT': { name: 'Eicher Motors', initials: 'EM', color: '#b91c1c' },
  'NSE:GICRE': { name: 'GIC Re', initials: 'GR', color: '#0891b2' },
  'NSE:HDFCLIFE': { name: 'HDFC Life', initials: 'HL', color: '#dc2626' },
  'NSE:ICICIPRU': { name: 'ICICI Prudential', initials: 'IP', color: '#1e40af' },
};

export function getCompanyLogo(symbol: string): { name: string; initials: string; color: string } {
  const upper = symbol.toUpperCase();
  
  // Normalize different symbol formats to NSE: format
  let normalized = upper;
  if (upper.includes(':')) {
    // Already has exchange prefix (e.g., "NSE:HDFCBANK")
    normalized = upper;
  } else if (upper.includes('.')) {
    // Handle .NS, .BO, .BK formats (e.g., "HDFCBANK.NS" → "NSE:HDFCBANK")
    normalized = `NSE:${upper.split('.')[0]}`;
  } else {
    // Plain symbol (e.g., "HDFCBANK" → "NSE:HDFCBANK")
    normalized = `NSE:${upper}`;
  }
  
  const logoData = COMPANY_LOGOS[normalized];
  if (logoData) return logoData;
  
  // If not found, try without NSE prefix (for partial matches)
  const baseSymbol = upper.split('.')[0].split(':').pop() || upper;
  const partialMatch = Object.entries(COMPANY_LOGOS).find(
    ([key]) => key.includes(`:${baseSymbol}`)
  );
  
  if (partialMatch) return partialMatch[1];
  
  // Fallback
  return {
    name: symbol,
    initials: baseSymbol.substring(0, 2),
    color: '#6b7280'
  };
}

export function getCompanyInitials(symbol: string): string {
  return getCompanyLogo(symbol).initials;
}

export function getCompanyColor(symbol: string): string {
  return getCompanyLogo(symbol).color;
}
