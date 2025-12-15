CREATE TABLE `customerRelationships` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerId` int NOT NULL,
	`relatedCompanyName` varchar(255) NOT NULL,
	`relatedCompanyId` int,
	`relationshipType` enum('customer','supplier','partner','competitor','investor','subsidiary_customer') NOT NULL,
	`description` text,
	`contractValue` bigint,
	`contractCurrency` varchar(8) DEFAULT 'USD',
	`startDate` timestamp,
	`endDate` timestamp,
	`relationshipStrength` enum('strong','moderate','weak','unknown') DEFAULT 'unknown',
	`sourceType` varchar(64),
	`sourceUrl` varchar(512),
	`isVerified` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `customerRelationships_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `financialMetrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerId` int NOT NULL,
	`year` varchar(8) NOT NULL,
	`quarter` varchar(4),
	`revenue` bigint,
	`revenueGrowth` varchar(16),
	`grossProfit` bigint,
	`operatingIncome` bigint,
	`netIncome` bigint,
	`grossMargin` varchar(16),
	`operatingMargin` varchar(16),
	`netMargin` varchar(16),
	`employeeCount` int,
	`revenuePerEmployee` bigint,
	`currency` varchar(8) DEFAULT 'USD',
	`source` varchar(128),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `financialMetrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `productsServices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(128),
	`type` enum('product','service','solution','platform') DEFAULT 'product',
	`description` text,
	`targetAudience` text,
	`keyFeatures` text,
	`marketPosition` varchar(64),
	`competitorProducts` text,
	`relevanceScore` int,
	`potentialOpportunity` text,
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `productsServices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `customers` ADD `businessDescription` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `coreProducts` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `targetMarkets` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `competitiveAdvantage` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `hqCountry` varchar(64);--> statement-breakpoint
ALTER TABLE `customers` ADD `hqRegion` varchar(64);--> statement-breakpoint
ALTER TABLE `customers` ADD `hqCity` varchar(64);--> statement-breakpoint
ALTER TABLE `customers` ADD `hqAddress` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `hqLatitude` varchar(32);--> statement-breakpoint
ALTER TABLE `customers` ADD `hqLongitude` varchar(32);--> statement-breakpoint
ALTER TABLE `customers` ADD `operatingRegions` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `countryCount` int;--> statement-breakpoint
ALTER TABLE `customers` ADD `revenueGrowthRate` varchar(16);--> statement-breakpoint
ALTER TABLE `customers` ADD `profitMargin` varchar(16);--> statement-breakpoint
ALTER TABLE `customers` ADD `employeeGrowthRate` varchar(16);--> statement-breakpoint
ALTER TABLE `customers` ADD `marketCap` bigint;--> statement-breakpoint
ALTER TABLE `customers` ADD `strategy` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `strategicPriorities` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `expansionPlans` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `digitalInitiatives` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `recentAcquisitions` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `partnerships` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `complianceStatus` enum('compliant','pending','issues','unknown') DEFAULT 'unknown';--> statement-breakpoint
ALTER TABLE `customers` ADD `complianceNotes` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `legalIssues` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `regulatoryEnvironment` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `certifications` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `keyExecutives` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `aiSummary` text;--> statement-breakpoint
ALTER TABLE `customers` ADD `aiSummaryUpdatedAt` timestamp;--> statement-breakpoint
ALTER TABLE `customers` ADD `dataCompleteness` int;--> statement-breakpoint
ALTER TABLE `customers` ADD `lastVerifiedAt` timestamp;--> statement-breakpoint
ALTER TABLE `newsItems` ADD `strategicTags` text;--> statement-breakpoint
ALTER TABLE `subsidiaries` ADD `latitude` varchar(32);--> statement-breakpoint
ALTER TABLE `subsidiaries` ADD `longitude` varchar(32);--> statement-breakpoint
ALTER TABLE `subsidiaries` ADD `businessFocus` text;