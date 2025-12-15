/**
 * D&B (Dun & Bradstreet) Report Parser
 * Parses PDF and Excel reports to extract company information
 */

export interface DnbParsedData {
  // Identifiers
  dunsNumber?: string;
  globalUltimateId?: string;
  domesticUltimateId?: string;
  
  // Company Info
  companyName?: string;
  tradeName?: string;
  primaryAddress?: string;
  country?: string;
  
  // Business Info
  yearStarted?: string;
  incorporationYear?: string;
  legalStructure?: string;
  sicCodes?: string[];
  naicsCodes?: string[];
  lineOfBusiness?: string;
  
  // Financial Data
  annualSales?: number;
  salesCurrency?: string;
  netWorth?: number;
  employeesTotal?: number;
  employeesHere?: number;
  
  // Risk Scores
  paydeexScore?: number;
  financialStressScore?: number;
  failureScore?: number;
  delinquencyScore?: number;
  
  // Credit Info
  creditLimitRecommendation?: number;
  creditLimitCurrency?: string;
  
  // Corporate Hierarchy
  parentCompanyName?: string;
  parentDunsNumber?: string;
  ultimateParentName?: string;
  ultimateParentDuns?: string;
  familyTreeMembersCount?: number;
  
  // Raw data
  rawText?: string;
}

/**
 * Parse D&B report from text content (extracted from PDF or Excel)
 */
export function parseDnbReport(content: string, fileType: 'pdf' | 'excel' | 'json' | 'xml'): DnbParsedData {
  const result: DnbParsedData = {
    rawText: content.substring(0, 10000), // Store first 10k chars for reference
  };
  
  // Common patterns for D&B reports
  const patterns = {
    dunsNumber: /D-?U-?N-?S(?:\s*(?:Number|#|No\.?)?)?[:\s]*(\d{2}-?\d{3}-?\d{4}|\d{9})/i,
    companyName: /(?:Company|Business|Legal)\s*Name[:\s]*([^\n\r]+)/i,
    tradeName: /(?:Trade|DBA|Doing Business As)\s*Name[:\s]*([^\n\r]+)/i,
    address: /(?:Primary|Business|Registered)\s*Address[:\s]*([^\n\r]+(?:\n[^\n\r]+)?)/i,
    country: /Country[:\s]*([A-Za-z\s]+)/i,
    yearStarted: /(?:Year\s*Started|Founded|Established)[:\s]*(\d{4})/i,
    incorporationYear: /(?:Incorporated|Incorporation\s*Year)[:\s]*(\d{4})/i,
    legalStructure: /(?:Legal\s*Structure|Entity\s*Type|Business\s*Type)[:\s]*([^\n\r]+)/i,
    sicCode: /SIC(?:\s*Code)?[:\s]*(\d{4})/gi,
    naicsCode: /NAICS(?:\s*Code)?[:\s]*(\d{6})/gi,
    lineOfBusiness: /(?:Line\s*of\s*Business|Business\s*Description|Primary\s*Activity)[:\s]*([^\n\r]+)/i,
    annualSales: /(?:Annual\s*Sales|Revenue|Turnover)[:\s]*\$?\s*([\d,]+(?:\.\d+)?)\s*(?:million|M|billion|B)?/i,
    employees: /(?:Total\s*)?Employees[:\s]*([\d,]+)/i,
    employeesHere: /Employees\s*(?:at\s*)?(?:this\s*)?(?:Location|Here)[:\s]*([\d,]+)/i,
    paydeexScore: /PAYDEX(?:\s*Score)?[:\s]*(\d{1,3})/i,
    financialStressScore: /(?:Financial\s*Stress|Stress)\s*(?:Score|Class)[:\s]*(\d)/i,
    failureScore: /(?:Failure|Bankruptcy)\s*Score[:\s]*(\d{1,3})/i,
    delinquencyScore: /Delinquency\s*Score[:\s]*(\d{1,3})/i,
    creditLimit: /(?:Credit\s*Limit|Recommended\s*Credit)[:\s]*\$?\s*([\d,]+)/i,
    parentCompany: /(?:Parent|Headquarters|Ultimate)\s*Company[:\s]*([^\n\r]+)/i,
    parentDuns: /Parent\s*(?:D-?U-?N-?S|DUNS)[:\s]*(\d{9})/i,
    ultimateParent: /(?:Global|Domestic)\s*Ultimate[:\s]*([^\n\r]+)/i,
    familyMembers: /(?:Family\s*Tree|Corporate\s*Family)\s*(?:Members)?[:\s]*(\d+)/i,
  };
  
  // Extract DUNS number
  const dunsMatch = content.match(patterns.dunsNumber);
  if (dunsMatch) {
    result.dunsNumber = dunsMatch[1].replace(/-/g, '');
  }
  
  // Extract company name
  const companyMatch = content.match(patterns.companyName);
  if (companyMatch) {
    result.companyName = companyMatch[1].trim();
  }
  
  // Extract trade name
  const tradeMatch = content.match(patterns.tradeName);
  if (tradeMatch) {
    result.tradeName = tradeMatch[1].trim();
  }
  
  // Extract address
  const addressMatch = content.match(patterns.address);
  if (addressMatch) {
    result.primaryAddress = addressMatch[1].trim().replace(/\n/g, ', ');
  }
  
  // Extract country
  const countryMatch = content.match(patterns.country);
  if (countryMatch) {
    result.country = countryMatch[1].trim();
  }
  
  // Extract year started
  const yearMatch = content.match(patterns.yearStarted);
  if (yearMatch) {
    result.yearStarted = yearMatch[1];
  }
  
  // Extract incorporation year
  const incorpMatch = content.match(patterns.incorporationYear);
  if (incorpMatch) {
    result.incorporationYear = incorpMatch[1];
  }
  
  // Extract legal structure
  const legalMatch = content.match(patterns.legalStructure);
  if (legalMatch) {
    result.legalStructure = legalMatch[1].trim();
  }
  
  // Extract SIC codes
  const sicMatches = Array.from(content.matchAll(patterns.sicCode));
  const sicCodes: string[] = [];
  for (const match of sicMatches) {
    if (!sicCodes.includes(match[1])) {
      sicCodes.push(match[1]);
    }
  }
  if (sicCodes.length > 0) {
    result.sicCodes = sicCodes;
  }
  
  // Extract NAICS codes
  const naicsMatches = Array.from(content.matchAll(patterns.naicsCode));
  const naicsCodes: string[] = [];
  for (const match of naicsMatches) {
    if (!naicsCodes.includes(match[1])) {
      naicsCodes.push(match[1]);
    }
  }
  if (naicsCodes.length > 0) {
    result.naicsCodes = naicsCodes;
  }
  
  // Extract line of business
  const lobMatch = content.match(patterns.lineOfBusiness);
  if (lobMatch) {
    result.lineOfBusiness = lobMatch[1].trim();
  }
  
  // Extract annual sales
  const salesMatch = content.match(patterns.annualSales);
  if (salesMatch) {
    let sales = parseFloat(salesMatch[1].replace(/,/g, ''));
    const salesText = salesMatch[0].toLowerCase();
    if (salesText.includes('billion') || salesText.includes('b')) {
      sales *= 1000000000;
    } else if (salesText.includes('million') || salesText.includes('m')) {
      sales *= 1000000;
    }
    result.annualSales = Math.round(sales);
    result.salesCurrency = 'USD';
  }
  
  // Extract employees
  const empMatch = content.match(patterns.employees);
  if (empMatch) {
    result.employeesTotal = parseInt(empMatch[1].replace(/,/g, ''));
  }
  
  const empHereMatch = content.match(patterns.employeesHere);
  if (empHereMatch) {
    result.employeesHere = parseInt(empHereMatch[1].replace(/,/g, ''));
  }
  
  // Extract risk scores
  const paydeexMatch = content.match(patterns.paydeexScore);
  if (paydeexMatch) {
    result.paydeexScore = parseInt(paydeexMatch[1]);
  }
  
  const stressMatch = content.match(patterns.financialStressScore);
  if (stressMatch) {
    result.financialStressScore = parseInt(stressMatch[1]);
  }
  
  const failureMatch = content.match(patterns.failureScore);
  if (failureMatch) {
    result.failureScore = parseInt(failureMatch[1]);
  }
  
  const delinqMatch = content.match(patterns.delinquencyScore);
  if (delinqMatch) {
    result.delinquencyScore = parseInt(delinqMatch[1]);
  }
  
  // Extract credit limit
  const creditMatch = content.match(patterns.creditLimit);
  if (creditMatch) {
    result.creditLimitRecommendation = parseInt(creditMatch[1].replace(/,/g, ''));
    result.creditLimitCurrency = 'USD';
  }
  
  // Extract parent company
  const parentMatch = content.match(patterns.parentCompany);
  if (parentMatch) {
    result.parentCompanyName = parentMatch[1].trim();
  }
  
  const parentDunsMatch = content.match(patterns.parentDuns);
  if (parentDunsMatch) {
    result.parentDunsNumber = parentDunsMatch[1];
  }
  
  // Extract ultimate parent
  const ultimateMatch = content.match(patterns.ultimateParent);
  if (ultimateMatch) {
    result.ultimateParentName = ultimateMatch[1].trim();
  }
  
  // Extract family members count
  const familyMatch = content.match(patterns.familyMembers);
  if (familyMatch) {
    result.familyTreeMembersCount = parseInt(familyMatch[1]);
  }
  
  return result;
}

/**
 * Parse Excel-based D&B report
 * Expects rows with key-value pairs or structured data
 */
export function parseDnbExcel(rows: Record<string, unknown>[]): DnbParsedData {
  const result: DnbParsedData = {};
  
  // Common column name mappings
  const columnMappings: Record<string, keyof DnbParsedData> = {
    'duns': 'dunsNumber',
    'duns_number': 'dunsNumber',
    'd-u-n-s': 'dunsNumber',
    'company_name': 'companyName',
    'business_name': 'companyName',
    'legal_name': 'companyName',
    'trade_name': 'tradeName',
    'dba': 'tradeName',
    'address': 'primaryAddress',
    'primary_address': 'primaryAddress',
    'country': 'country',
    'year_started': 'yearStarted',
    'founded': 'yearStarted',
    'incorporation_year': 'incorporationYear',
    'legal_structure': 'legalStructure',
    'entity_type': 'legalStructure',
    'sic_code': 'sicCodes',
    'naics_code': 'naicsCodes',
    'line_of_business': 'lineOfBusiness',
    'business_description': 'lineOfBusiness',
    'annual_sales': 'annualSales',
    'revenue': 'annualSales',
    'employees': 'employeesTotal',
    'total_employees': 'employeesTotal',
    'employees_here': 'employeesHere',
    'paydex': 'paydeexScore',
    'paydex_score': 'paydeexScore',
    'financial_stress_score': 'financialStressScore',
    'failure_score': 'failureScore',
    'delinquency_score': 'delinquencyScore',
    'credit_limit': 'creditLimitRecommendation',
    'parent_company': 'parentCompanyName',
    'parent_duns': 'parentDunsNumber',
    'ultimate_parent': 'ultimateParentName',
    'family_members': 'familyTreeMembersCount',
  };
  
  // If single row with all data
  if (rows.length === 1) {
    const row = rows[0];
    for (const [key, value] of Object.entries(row)) {
      const normalizedKey = key.toLowerCase().replace(/\s+/g, '_');
      const mappedKey = columnMappings[normalizedKey];
      if (mappedKey && value !== null && value !== undefined) {
        if (mappedKey === 'sicCodes' || mappedKey === 'naicsCodes') {
          (result as Record<string, unknown>)[mappedKey] = String(value).split(',').map(s => s.trim());
        } else if (typeof value === 'number') {
          (result as Record<string, unknown>)[mappedKey] = value;
        } else {
          (result as Record<string, unknown>)[mappedKey] = String(value);
        }
      }
    }
  }
  
  // If key-value pairs in rows
  if (rows.length > 1 && rows[0] && ('key' in rows[0] || 'field' in rows[0] || 'attribute' in rows[0])) {
    for (const row of rows) {
      const key = String(row.key || row.field || row.attribute || '').toLowerCase().replace(/\s+/g, '_');
      const value = row.value || row.data || row.content;
      const mappedKey = columnMappings[key];
      if (mappedKey && value !== null && value !== undefined) {
        (result as Record<string, unknown>)[mappedKey] = value;
      }
    }
  }
  
  return result;
}

/**
 * Map parsed D&B data to customer fields
 */
export function mapDnbToCustomer(dnbData: DnbParsedData): Record<string, unknown> {
  return {
    globalOneId: dnbData.dunsNumber,
    name: dnbData.companyName,
    tradeName: dnbData.tradeName,
    hqAddress: dnbData.primaryAddress,
    hqCountry: dnbData.country,
    foundedDate: dnbData.yearStarted || dnbData.incorporationYear,
    industryCode: dnbData.sicCodes?.[0] || dnbData.naicsCodes?.[0],
    businessDescription: dnbData.lineOfBusiness,
    annualRevenue: dnbData.annualSales,
    revenueCurrency: dnbData.salesCurrency || 'USD',
    employeeCount: dnbData.employeesTotal,
    riskLevel: dnbData.failureScore 
      ? (dnbData.failureScore > 70 ? 'high' : dnbData.failureScore > 40 ? 'medium' : 'low')
      : 'unknown',
  };
}
