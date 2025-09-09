/* 
Visualisation 1

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link
 
Graph Type: Line Chart
x-axis: Year
y-axis: With_Internet_Percentage
Filter: State
Tooltips:  
    •	With_Internet
    •	Total_Households
    •	With_Internet_Percentage

Important: this visual include perdiction data, there before 2009-2017 could use 
solid line, 2017-2025 could use dash line
 */


-- Internet access data by year and state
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
Visualisation 5

Tableau Public URL: 
https://public.tableau.com/views/Robo_visual/Dashboard2?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link
 
Graph Type: Pie Chart
Value: Cyberbullying, Percentage
Filter: State
Tooltips:  Percentage

Graph Type: Pie Chart
Value: Exposure_Status, Percentage
Filter: State
Tooltips:  Percentage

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