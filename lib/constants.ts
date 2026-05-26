export const NAV_ITEMS = [
    { href: '/', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
     { href: '/mcp', label: 'MCP' },
];

// Sign-up form select options
export const INVESTMENT_GOALS = [
    { value: 'Growth', label: 'Growth' },
    { value: 'Income', label: 'Income' },
    { value: 'Balanced', label: 'Balanced' },
    { value: 'Conservative', label: 'Conservative' },
];

export const RISK_TOLERANCE_OPTIONS = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
];

export const PREFERRED_INDUSTRIES = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Energy', label: 'Energy' },
    { value: 'Consumer Goods', label: 'Consumer Goods' },
];

export const ALERT_TYPE_OPTIONS = [
    { value: 'upper', label: 'Upper' },
    { value: 'lower', label: 'Lower' },
];

export const CONDITION_OPTIONS = [
    { value: 'greater', label: 'Greater than (>)' },
    { value: 'less', label: 'Less than (<)' },
];

// TradingView Charts
export const MARKET_OVERVIEW_WIDGET_CONFIG = {
    colorTheme: 'dark', // dark mode
    dateRange: '12M', // last 12 months
    locale: 'en', // language
    largeChartUrl: '', // link to a large chart if needed
    isTransparent: true, // makes background transparent
    showFloatingTooltip: true, // show tooltip on hover
    plotLineColorGrowing: '#0FEDBE', // line color when price goes up
    plotLineColorFalling: '#0FEDBE', // line color when price falls
    gridLineColor: 'rgba(240, 243, 250, 0)', // grid line color
    scaleFontColor: '#DBDBDB', // font color for scale
    belowLineFillColorGrowing: 'rgba(41, 98, 255, 0.12)', // fill under line when growing
    belowLineFillColorFalling: 'rgba(41, 98, 255, 0.12)', // fill under line when falling
    belowLineFillColorGrowingBottom: 'rgba(41, 98, 255, 0)',
    belowLineFillColorFallingBottom: 'rgba(41, 98, 255, 0)',
    symbolActiveColor: 'rgba(15, 237, 190, 0.05)', // highlight color for active symbol
    tabs: [
        {
            title: 'Nifty Financial Services',
            symbols: [
                { s: 'NSE:HDFCBANK', d: 'HDFC Bank' },
                { s: 'NSE:ICICIBANK', d: 'ICICI Bank' },
                { s: 'NSE:SBIN', d: 'State Bank of India' },
                { s: 'NSE:KOTAKBANK', d: 'Kotak Mahindra Bank' },
                { s: 'NSE:AXISBANK', d: 'Axis Bank' },
                { s: 'NSE:BAJFINANCE', d: 'Bajaj Finance' },
            ],
        },
        {
            title: 'Nifty Technology',
            symbols: [
                { s: 'NSE:TCS', d: 'Tata Consultancy Services' },
                { s: 'NSE:INFY', d: 'Infosys' },
                { s: 'NSE:HCLTECH', d: 'HCL Technologies' },
                { s: 'NSE:WIPRO', d: 'Wipro' },
                { s: 'NSE:TECHM', d: 'Tech Mahindra' },
                { s: 'NSE:PERSISTENT', d: 'Persistent Systems' },
            ],
        },
        {
            title: 'Nifty Consumption',
            symbols: [
                { s: 'NSE:RELIANCE', d: 'Reliance Industries' },
                { s: 'NSE:ITC', d: 'ITC' },
                { s: 'NSE:LT', d: 'Larsen & Toubro' },
                { s: 'NSE:MARUTI', d: 'Maruti Suzuki' },
                { s: 'NSE:TITAN', d: 'Titan Company' },
                { s: 'NSE:BHARTIARTL', d: 'Bharti Airtel' },
            ],
        },
    ],
    support_host: 'https://www.tradingview.com', // TradingView host
    backgroundColor: '#141414', // background color
    width: '100%', // full width
    height: 600, // height in px
    showSymbolLogo: true, // show logo next to symbols
    showChart: true, // display mini chart
};

export const HEATMAP_WIDGET_CONFIG = {
    dataSource: 'NIFTY',
    blockSize: 'market_cap_basic',
    blockColor: 'change',
    grouping: 'sector',
    isTransparent: true,
    locale: 'en',
    symbolUrl: '',
    colorTheme: 'dark',
    exchanges: [],
    hasTopBar: false,
    isDataSetEnabled: false,
    isZoomEnabled: true,
    hasSymbolTooltip: true,
    isMonoSize: false,
    width: '100%',
    height: '600',
};

export const TOP_STORIES_WIDGET_CONFIG = {
    displayMode: 'regular',
    feedMode: 'market',
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    market: 'india',
    width: '100%',
    height: '600',
};

export const MARKET_DATA_WIDGET_CONFIG = {
    title: 'Indian Stocks',
    width: '100%',
    height: 600,
    locale: 'en',
    showSymbolLogo: true,
    colorTheme: 'dark',
    isTransparent: false,
    backgroundColor: '#0F0F0F',
    symbolsGroups: [
        {
            name: 'Nifty Financial Services',
            symbols: [
                { name: 'NSE:HDFCBANK', displayName: 'HDFC Bank' },
                { name: 'NSE:ICICIBANK', displayName: 'ICICI Bank' },
                { name: 'NSE:SBIN', displayName: 'State Bank of India' },
                { name: 'NSE:KOTAKBANK', displayName: 'Kotak Mahindra Bank' },
                { name: 'NSE:AXISBANK', displayName: 'Axis Bank' },
                { name: 'NSE:BAJFINANCE', displayName: 'Bajaj Finance' },
            ],
        },
        {
            name: 'Nifty Technology',
            symbols: [
                { name: 'NSE:TCS', displayName: 'Tata Consultancy Services' },
                { name: 'NSE:INFY', displayName: 'Infosys' },
                { name: 'NSE:HCLTECH', displayName: 'HCL Technologies' },
                { name: 'NSE:WIPRO', displayName: 'Wipro' },
                { name: 'NSE:TECHM', displayName: 'Tech Mahindra' },
                { name: 'NSE:PERSISTENT', displayName: 'Persistent Systems' },
            ],
        },
        {
            name: 'Nifty Consumption',
            symbols: [
                { name: 'NSE:RELIANCE', displayName: 'Reliance Industries' },
                { name: 'NSE:ITC', displayName: 'ITC' },
                { name: 'NSE:LT', displayName: 'Larsen & Toubro' },
                { name: 'NSE:MARUTI', displayName: 'Maruti Suzuki' },
                { name: 'NSE:TITAN', displayName: 'Titan Company' },
                { name: 'NSE:BHARTIARTL', displayName: 'Bharti Airtel' },
            ],
        },
    ],
};

export const SYMBOL_INFO_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 170,
});

export const CANDLE_CHART_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: true,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 1,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const BASELINE_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: false,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 10,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const TECHNICAL_ANALYSIS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 400,
    interval: '1h',
    largeChartUrl: '',
});

export const COMPANY_PROFILE_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 440,
});

export const COMPANY_FINANCIALS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 464,
    displayMode: 'regular',
    largeChartUrl: '',
});

export const POPULAR_STOCK_SYMBOLS = [
    // Nifty 50 Blue Chips
    'NSE:RELIANCE',
    'NSE:TCS',
    'NSE:HDFCBANK',
    'NSE:INFY',
    'NSE:ICICIBANK',
    'NSE:SBIN',
    'NSE:WIPRO',
    'NSE:LT',
    'NSE:MARUTI',
    'NSE:HCLTECH',

    // Banking & Finance
    'NSE:KOTAKBANK',
    'NSE:AXISBANK',
    'NSE:BAJFINANCE',
    'NSE:BAJAJFINSV',
    'NSE:HDFC',
    'NSE:ASIANPAINT',
    'NSE:BHARTIARTL',
    'NSE:JSWSTEEL',
    'NSE:INDIGO',
    'NSE:TECHM',

    // Energy & Infrastructure
    'NSE:POWERGRID',
    'NSE:SBICARD',
    'NSE:SUNPHARMA',
    'NSE:GAIL',
    'NSE:HEROMOTOCO',
    'NSE:NESTLEIND',
    'NSE:UNILEVER',
    'NSE:TITAN',
    'NSE:ADANIGREEN',
    'NSE:ADANITRANS',

    // Growth & Emerging
    'NSE:ADANIPOWER',
    'NSE:APOLLOHSP',
    'NSE:CHANDIMFG',
    'NSE:CIPLA',
    'NSE:COALINDIA',
    'NSE:DRREDDY',
    'NSE:EICHERMOT',
    'NSE:GICRE',
    'NSE:HDFCLIFE',
    'NSE:ICICIPRU',
];

export const NO_MARKET_NEWS =
    '<p class="mobile-text" style="margin:0 0 20px 0;font-size:16px;line-height:1.6;color:#4b5563;">No market news available today. Please check back tomorrow.</p>';

export const WATCHLIST_TABLE_HEADER = [
    'Company',
    'Symbol',
    'Price',
    'Change',
    'Market Cap',
    'P/E Ratio',
    'Alert',
    'Action',
];
