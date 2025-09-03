\set ON_ERROR_STOP on
SET search_path = public;

\copy "State"("State_id","State_Name") FROM '/data/State.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Category"("Category_id","Category_Type","Category_Value") FROM '/data/Category.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Internet_Access"("Year","State_id","With_Internet","Total_Households","With_Internet_Percentage") FROM '/data/Internet_Access.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Children_Cyberbullying"("State_id","Cyberbullying","Percentage") FROM '/data/Children_Cyberbullying.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Inappropriate_Material"("State_id","Exposure_Status","Percentage") FROM '/data/Inappropriate_Material.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Children_Mobile_Access"("Year","Category_id","Access_Percentage") FROM '/data/Children_Mobile_Access.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Children_Mobile_Usage"("Year","Category_id","Activity","Usage_Percentage") FROM '/data/Children_Mobile_Usage.csv' WITH (FORMAT csv, HEADER true, NULL '');
\copy "Children_InternetUseHours"("Age_Group","Hours_Per_Week","Total") FROM '/data/Children_InternetUseHours.csv' WITH (FORMAT csv, HEADER true, NULL '');
