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

Data Analytics:
These days the internet is part of everyday family life—video chats with grandparents, sharing photos, paying bills, streaming together. 
The chart shows how Australia moved from about 7 in 10 homes in 2008 to almost 9 in 10 today, rising fast at first and then settling into gentle, steady growth once most families were connected.
From 2017 onward the points are forecasts, showing where the trend is heading.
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

Data Analytics:
As home internet became part of everyday family life, children’s access to mobiles grew alongside it.
Overall, access climbed from about 41% in 2015 to roughly 46.3% by 2020, a steady rise of about 1 point each year.
 
Age. Access grows with age. By 2020, 12–13-year-olds are highest (~81%), 10–11 sit around 46.5%, 8–9 around 30.7%, and 6–7 about 25%. 
Younger groups steadily close the gap each year.

Gender. Girls are consistently a little higher than boys—by 2020, girls are around 47–49%,
boys around 43–45% (a small 2–3 point gap).

State/Territory. All states move upward together. Most sit within 5–10 percentage points of each other,
showing the same broad pattern wherever families live.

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
 
 Data Analytics:
As more children had a phone in their hands, what they do with it grew, too. Most activities trend up from 2015 to 2020. The biggest everyday uses are playing games, taking photos/videos, and using apps—all sitting around the two-thirds of kids mark by 2020.
Communication has climbed as well: texting, calling parents or friends, and picture messages now involve about half of kids, up from roughly a third at the start. Even simple internet access on the phone has risen from the mid-30s to the mid-40s%.
 
 Gender insights. Boys’ usage leans slightly more to gaming, girls slightly more to sharing and chat—but differences are small, so one clear set of family rules will fit both.
 
 Age insights. Games, photos/videos, and apps stay highest every year. 6–9s are heavy on games/apps but lighter on texting and calls; by 10–11 things even out; 12–13 look balanced—phones for fun and keeping in touch.
 
Across states, kids use phones in very similar ways—by 2020 about 7 in 10 play games, around two-thirds take photos/use apps, and about 6 in 10 text.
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

Data Analytics:
This chart shows weekly time on mobiles. Most kids are light users: the largest group spends under 2 hours a week (about 851,600 children).
A big middle spends 5–19 hours in total, while over 20 hours is the smallest group (about 133,700).

As kids get older, weekly screen time shifts from very light to moderate and heavy use. Most 5–8s stay under 2 hours, 9–11s cluster around 5–9 hours,
and by 12–14 the largest group is 10–19 hours with a clear rise in 20+ hours.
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

Data Analytics:
Time online is only part of the picture—what kids run into matters too. Most children report no exposure to inappropriate content or cyberbullying, but a real minority—around one in ten—do.
A small “don’t know” slice suggests some incidents may go unseen or unreported. The pattern looks similar across states.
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