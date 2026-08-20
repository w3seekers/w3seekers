var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The source Element width/height Attribute</h1>',
'',
'<picture>',
'  <source media="(min-width:900px)" srcset="computer.png" width="900" height="400">',
'  <source media="(min-width:600px)" srcset="clock.png" width="600" height="800">',
'  <source media="(min-width:300px)" srcset="desk.jpg" width="300" height="800">',
'  <img src="mobile.png" alt="mobile" style="width:auto;">',
'</picture>',
'',
'</body>',
'</html>'
].join('\n');