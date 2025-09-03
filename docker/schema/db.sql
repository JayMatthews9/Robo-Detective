DROP TABLE IF EXISTS "Children_InternetUseHours";
DROP TABLE IF EXISTS "Children_Mobile_Usage";
DROP TABLE IF EXISTS "Children_Mobile_Access";
DROP TABLE IF EXISTS "Inappropriate_Material";
DROP TABLE IF EXISTS "Children_Cyberbullying";
DROP TABLE IF EXISTS "Internet_Access";
DROP TABLE IF EXISTS "Category";
DROP TABLE IF EXISTS "State";

CREATE TABLE "State" (
  "State_id"   INTEGER PRIMARY KEY,
  "State_Name" VARCHAR(50) NOT NULL
);

CREATE TABLE "Category" (
  "Category_id"    INTEGER PRIMARY KEY,
  "Category_Type"  VARCHAR(30) NOT NULL,
  "Category_Value" VARCHAR(50) NOT NULL
);

CREATE TABLE "Internet_Access" (
  "Year"                     INTEGER NOT NULL,
  "State_id"                 INTEGER NOT NULL,
  "With_Internet"            INTEGER,
  "Total_Households"         INTEGER,
  "With_Internet_Percentage" DECIMAL(4,1) CHECK ("With_Internet_Percentage" BETWEEN 0 AND 100),
  PRIMARY KEY ("Year","State_id")
);

CREATE TABLE "Children_Cyberbullying" (
  "State_id"      INTEGER NOT NULL,
  "Cyberbullying" VARCHAR(20) NOT NULL,
  "Percentage"    DECIMAL(4,1) CHECK ("Percentage" BETWEEN 0 AND 100),
  PRIMARY KEY ("State_id","Cyberbullying")
);

CREATE TABLE "Inappropriate_Material" (
  "State_id"        INTEGER NOT NULL,
  "Exposure_Status" VARCHAR(20) NOT NULL,
  "Percentage"      DECIMAL(4,1) CHECK ("Percentage" BETWEEN 0 AND 100),
  PRIMARY KEY ("State_id","Exposure_Status")
);

CREATE TABLE "Children_Mobile_Access" (
  "Year"              INTEGER NOT NULL,
  "Category_id"       INTEGER NOT NULL,
  "Access_Percentage" DECIMAL(4,1) CHECK ("Access_Percentage" BETWEEN 0 AND 100),
  PRIMARY KEY ("Year","Category_id")
);

CREATE TABLE "Children_Mobile_Usage" (
  "Year"             INTEGER NOT NULL,
  "Category_id"      INTEGER NOT NULL,
  "Activity"         VARCHAR(80) NOT NULL,
  "Usage_Percentage" DECIMAL(4,1) CHECK ("Usage_Percentage" BETWEEN 0 AND 100),
  PRIMARY KEY ("Year","Category_id","Activity")
);

CREATE TABLE "Children_InternetUseHours" (
  "Age_Group"        VARCHAR(20) NOT NULL,
  "Hours_Per_Week"   VARCHAR(20) NOT NULL,
  "Total"            INTEGER,
  PRIMARY KEY ("Age_Group","Hours_Per_Week")
);

ALTER TABLE "Internet_Access"
  ADD FOREIGN KEY ("State_id") REFERENCES "State" ("State_id");

ALTER TABLE "Children_Cyberbullying"
  ADD FOREIGN KEY ("State_id") REFERENCES "State" ("State_id");

ALTER TABLE "Inappropriate_Material"
  ADD FOREIGN KEY ("State_id") REFERENCES "State" ("State_id");

ALTER TABLE "Children_Mobile_Access"
  ADD FOREIGN KEY ("Category_id") REFERENCES "Category" ("Category_id");

ALTER TABLE "Children_Mobile_Usage"
  ADD FOREIGN KEY ("Category_id") REFERENCES "Category" ("Category_id");