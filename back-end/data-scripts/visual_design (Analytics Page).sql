/* 
Visualisation 1

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link
 
Graph Type: Line Chart
x-axis: Year
y-axis: With_Internet_Percentage
Filter (dropdown list): State
Tooltips:  
    •	With_Internet
    •	Total_Households
    •	With_Internet_Percentage

Important: this visual include perdiction data, there before 2009-2017 could use 
solid line, 2017-2025 could use dash line
 */

SELECT 
    ia."Year",
    s."State_id",
    s."State_Name",
    ia."With_Internet",
    ia."Total_Households",
    ia."With_Internet_Percentage"
FROM "Internet_Access" ia
JOIN "State" s 
  ON ia."State_id" = s."State_id"
ORDER BY ia."Year", s."State_Name";

/* 
Visualisation 2

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard3?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link

Graph Type: Stacked Bar Chart
x-axis: Year
y-axis: Access_Percentage
Filter: Category_Type
Tooltips:  
    •	Category_Type
    •	Year
    •	Access_Percentage

Important: Tableau has limitations of choosing color and filter styles, ideally want to use tile slicer instead of list, and feel free to change 
colors. Another thing is percentage doesn't mean overall percentage in each category type, but in category value, such as 45% in Boys means 
in Boys group has 45% boys have access to mobile, however the proprtion of boys in gender is unknown, therefore y-axis may need to adjust by need.

 */

SELECT
  c."Category_id",
  c."Category_Type",
  c."Category_Value",
  a."Year",
  a."Access_Percentage"
FROM "Children_Mobile_Access" AS a
INNER JOIN "Category" AS c
  ON c."Category_id" = a."Category_id"
ORDER BY a."Year", c."Category_Type", c."Category_Value";

 /* 
Visualisation 3

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard4?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link
 
Graph Type: Line Chart
x-axis: Year
y-axis: Usage_Percentage
Legend: Activity
Filter (dropdown list): Gender, Age Group, State
Tooltips:  
    •	Activity
    •	Year
    •	Usage_Percentage

Important: Dashboard has limited space, structure can be adjusted. Also graphs are a bit messy with 10 activities, may be some lines can be changed
to dash line, there's a sample:
https://www.acma.gov.au/publications/2020-12/report/kids-and-mobiles-how-australian-children-are-using-mobile-phones#:~:text=In%202020%2C%20just%20under%20half,up%20from%2041%25%20in%202015.&text=Base%3A%20Australians%20aged%206%20to,Table%202%20in%20the%20methodology
 
 Important: you may want to add Reset button to return to default which Tableau doesn't have button options.
 */

SELECT
  c."Category_id",
  c."Category_Type",
  c."Category_Value",
  u."Year",
  u."Activity",
  u."Usage_Percentage"
FROM "Children_Mobile_Usage" AS u
INNER JOIN "Category" AS c
  ON c."Category_id" = u."Category_id"
ORDER BY u."Year", c."Category_Type", c."Category_Value", u."Activity";

 /* 
Visualisation 4

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard5?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link
 
Graph Type: Bar Chart
x-axis: Hours_Per_Week
y-axis: Total
Filter: Age_Group
Tooltips:  
    •	Hours_Per_Week
    •	Total

Important: pay attention to x-axis order. 
 */

SELECT * FROM "Children_InternetUseHours";

/* 
Visualisation 5

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard2?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link
 
Graph Type: Pie Chart
Value: Cyberbullying, Percentage
Filter (dropdown list): State
Tooltips: Percentage

Graph Type: Pie Chart
Value: Exposure_Status, Percentage
Filter (dropdown list): State
Tooltips: Percentage

 */

-- Inappropriate material exposure by state
SELECT 
    s."State_id",
    s."State_Name",
    i."Exposure_Status",
    i."Percentage"
FROM "Inappropriate_Material" i
JOIN "State" s 
  ON i."State_id" = s."State_id"
ORDER BY s."State_Name", i."Exposure_Status";

-- Cyberbullying percentages by state
SELECT 
    s."State_id",
    s."State_Name",
    c."Cyberbullying",
    c."Percentage"
FROM "Children_Cyberbullying" c
JOIN "State" s 
  ON c."State_id" = s."State_id"
ORDER BY s."State_Name", c."Cyberbullying";