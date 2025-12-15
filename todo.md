# Customer Intelligence Dashboard - Project TODO

## Core Infrastructure
- [x] Database schema for customers, subsidiaries, opportunities, deals, news
- [x] tRPC routers for all data operations
- [ ] File upload and parsing utilities

## Dashboard & Navigation
- [x] Dashboard layout with sidebar navigation
- [x] Overview metrics cards (customers, opportunities, deals, alerts)
- [x] Quick access navigation to all modules

## Customer Profile Module
- [x] Customer list view with search and filters
- [x] Customer detail page with comprehensive info
- [x] Industry, size, geography, business segments display
- [x] Corporate structure overview

## Corporate Family Tree
- [x] Interactive tree diagram component
- [x] Parent company, subsidiaries, branches visualization
- [x] Hierarchical relationship display
- [x] Entity type indicators (parent/subsidiary/branch)
- [x] Expandable/collapsible tree nodes

## Business Opportunity Tracking
- [x] Opportunity list with status indicators
- [x] Opportunity pipeline visualization
- [x] Filtering by status, amount, date
- [ ] Potential vs existing opportunity separation
- [ ] Opportunity detail view

## Deal History Module
- [x] Closed deals list view
- [ ] Group-level transaction records
- [ ] Timeline visualization
- [ ] Cross-entity deal tracking (parent + subsidiaries)
- [ ] Deal statistics and summaries

## News Integration
- [x] News list display component
- [ ] Google search integration placeholder
- [x] AI analysis hooks (reserved endpoints)
- [ ] News categorization and filtering
- [ ] Related product/direction matching UI

## Data Import Interface
- [x] Data import page UI
- [ ] Excel file upload and parsing
- [ ] Word file upload and parsing
- [ ] Field mapping interface
- [ ] Corporate relationship detection
- [ ] Import preview and validation
- [ ] Batch data insertion

## Visualizations (Recharts)
- [x] Revenue trends chart
- [x] Opportunity funnel chart (pie chart)
- [ ] Deal distribution chart
- [ ] Geographic presence map/chart
- [ ] Subsidiary performance chart

## AI Analysis Panel
- [x] AI summary display component
- [x] Reserved API endpoints for AI integration
- [x] Product matching recommendations UI
- [x] Sales talking points generation
- [x] Actionable insights display

## Testing & Quality
- [x] Unit tests for tRPC procedures
- [ ] Data validation tests
- [ ] Import parsing tests


## Phase 2: Enhancement (Current)

### Sample Data
- [ ] Add 3-5 representative enterprise customers
- [ ] Add subsidiary structures for each customer
- [ ] Add sample opportunities and deals
- [ ] Add sample news items

### Excel Import
- [ ] Install xlsx parsing library
- [ ] Create file upload endpoint
- [ ] Implement Excel parsing logic
- [ ] Field mapping and data validation
- [ ] Batch insert to database

### News API Integration
- [ ] Research and select news API
- [ ] Create news fetch endpoint
- [ ] Implement customer-related news search
- [ ] Auto-populate news items

### Branding Customization
- [ ] Remove Manus login/OAuth references
- [ ] Update app title and branding
- [ ] Customize login page
- [ ] Update footer and credits


### Internationalization (i18n)
- [x] Add language context and provider
- [x] Create translation files for EN/zh-CN/zh-TW
- [x] Add language switcher component
- [x] Apply translations to key pages


## Phase 3: Standalone System (Current)

### Remove Manus Dependencies
- [x] Create standalone JWT authentication (no Manus OAuth)
- [x] Replace Manus LLM API with standard OpenAI API
- [x] Remove Manus-specific environment variables
- [x] Create portable .env.example file

### Standalone Features
- [x] Local user registration and login
- [x] Password-based authentication
- [x] Configurable OpenAI/compatible LLM endpoint
- [x] Docker deployment support

### Branding & Documentation
- [x] Remove all Manus branding
- [x] Create README with deployment instructions
- [x] Add environment configuration guide
- [x] Create sample data scripts


## Phase 4: Standalone & GitHub Ready

### Language Switching (Fix)
- [x] Make language switcher visible in header/navbar
- [x] Apply translations to all pages (Dashboard, Customers, etc.)
- [x] Test language switching functionality

### Standalone Source Code
- [x] Remove all Manus OAuth dependencies from core files
- [x] Create standalone authentication system
- [x] Replace Manus LLM with configurable OpenAI API
- [x] Create portable environment configuration
- [x] Remove "Powered by Manus" branding

### GitHub Ready
- [x] Create complete README with setup instructions
- [x] Add LICENSE file (MIT)
- [x] Create .gitignore file
- [x] Package source code for download
- [x] Provide deployment instructions


## Phase 5: v2.1 Data-Centric Optimization

### Key Information Modules (6 Dimensions)
- [x] Business Description - 业务描述/基本背景信息
- [x] Geographic Reach - 地理覆盖范围（总部及子公司位置）
- [x] Sales & Marketing - 销售市场/客户关系/产品服务
- [x] Financial Performance - 财务表现/统计数据
- [x] Strategy - 战略方向/发展规划
- [x] Compliance & Legal Risk - 合规与法律风险参考

### Database Schema Updates
- [x] Add business_description field to customers
- [x] Add strategy field to customers
- [x] Add compliance_notes field to customers
- [x] Create products_services table
- [x] Create customer_relationships table (B2B客户关系)
- [x] Add geographic coordinates to subsidiaries

### Unified Customer Profile Page
- [x] Redesign customer detail as presentation-ready view
- [x] Add tabbed sections for 6 key dimensions
- [x] Create summary cards for quick overview
- [ ] Add export/print functionality for presentations

### Data Visualization Enhancements
- [x] Geographic map showing HQ and subsidiaries
- [x] Financial metrics dashboard cards
- [x] Products/Services catalog view
- [ ] Customer relationship network diagram

### Flexible Data Import
- [x] Support dynamic field mapping
- [x] Auto-detect data structure from uploaded files
- [x] Preview and validate before import
- [ ] Merge/update existing records option


## Phase 6: v2.2 D&B Integration & Visualization Enhancements

### D&B Report Recognition Module
- [x] Create D&B report upload interface
- [x] Implement PDF/Excel parser for D&B reports
- [x] Extract key fields (DUNS number, company info, financials)
- [x] Auto-populate customer data from D&B reports
- [ ] Support incremental updates from new reports

### World Map Visualization
- [x] Create SVG world map component
- [x] Add location markers with different icons:
  - Blue person icon: Customer only (仅客户)
  - Brown building icon: Supplier only (仅供应商)
  - Pink combined icon: Customer & Supplier (客户&供应商)
  - Gray building icon: Subsidiary without business (没有业务往来的子公司)
- [x] Interactive hover/click for location details
- [x] Legend component for icon meanings

### Opportunity Pipeline Charts
- [x] Opportunity amount comparison (year-over-year bar chart)
- [x] Opportunity structure distribution (pie chart by win rate)
- [x] Opportunity amount by product (donut chart)
- [x] Date range selector for charts

### Group Subsidiary Opportunity List
- [x] Table with GlobalOneID, subsidiary name, opportunity name
- [x] Amount, status, business unit, product columns
- [x] Sortable columns
- [x] Filter by status (Closed-won, Pending, etc.)
- [x] Exclude Closed-lost filter option


## Phase 7: v3.1 AI Intelligent Enhancement

### UI Fixes & World Map Improvements
- [x] Fix UI inconsistencies across pages
- [x] Improve world map accuracy with proper coordinates
- [x] Add real geographic data for subsidiaries
- [x] Fix layout spacing and alignment issues

### AI Customer Dynamics Module (外部客户动态AI化抓取)
- [x] Create customer dynamics database schema
- [x] Implement AI-powered news/data crawling interface
- [x] Build global layout tracking (regions, subsidiaries, branches)
- [x] Add investment dynamics tracking (amount, field, partners)
- [x] Create project progress monitoring (stage, capacity, policy)
- [x] Implement unstructured data processing (news, reports, announcements)
- [ ] Build dynamic update system with 90%+ monthly refresh rate

### AI Matching & Knowledge Graph (内外部资源AI匹配建模)
- [x] Create Customer-Product-Opportunity knowledge graph schema
- [x] Build internal data integration (customer status, product params, history)
- [x] Implement AI matching algorithm for external dynamics to internal products
- [x] Create multi-dimensional matching rules library
- [x] Build product-customer recommendation engine (85%+ accuracy target)

### AI Decision Support System (AI辅助深度洞察与决策支撑)
- [x] Implement multi-dimensional attribution analysis
- [x] Generate customer deep insights (priority, potential needs, risks)
- [x] Build decision model for product recommendations
- [x] Create resource allocation calculator (regional HR/capital)
- [x] Build decision support visualization dashboard

### Deliverables
- [x] Customer dynamics AI analysis module (multi-filter support)
- [x] Product-customer matching recommendation tool
- [x] Decision support visualization dashboard
- [ ] Customer insight report template


## Phase 8: v3.2 Competitor Dynamics Tracking

### Competitor Database Schema
- [x] Create competitors table with category (telecom/integrator/cloud)
- [x] Create competitor_news table for tracking news/events
- [x] Create competitor_products table for product/service tracking
- [x] Add sample competitor data

### Telecom Operator Competitors
- [x] China Telecom (中国电信)
- [x] China Unicom (中国联通)
- [x] Singtel (新加坡电信)
- [x] NTT (日本电信)
- [x] Deutsche Telekom (德国电信)

### Integrator/Cloud Competitors
- [x] China Comservice (中通服)
- [x] Equinix
- [x] Alibaba Cloud (阿里云)

### Competitor Dynamics Page
- [x] Create competitor list view with category filters
- [x] Add competitor detail panel with strengths/weaknesses
- [x] Create revenue comparison bar chart
- [x] Add competitive position radar chart
- [x] Search and filter functionality

### Navigation & i18n
- [x] Add competitor navigation item
- [x] Add EN/zh-CN/zh-TW translations


## Phase 9: v3.3 Enhanced Competitor Dynamics

### Competitor Name Updates
- [x] China Telecom → China Telecom Global (中国电信国际)
- [x] China Unicom → China Unicom Global (中国联通国际)

### Enhanced Project Dynamics
- [x] Add detailed project tracking for each competitor
- [x] Include project timeline, status, investment amount
- [x] Show geographic scope and target markets
- [x] Add partner/customer information

### AI Decision Analysis
- [x] AI-powered competitive analysis
- [x] Market opportunity identification
- [x] Strategic recommendations
- [x] Risk assessment for each competitor

### Relationship Analysis
- [x] Conflict analysis (直接竞争项目)
- [x] Cooperation opportunities (合作机会)
- [x] Competition intensity scoring (竞争强度)
- [x] Our opportunities (我们的机会)
- [x] Visual relationship indicators
