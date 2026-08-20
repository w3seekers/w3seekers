var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The source Element with picture Element</h1>',
'',
'<picture>',
'  <source media="(min-width:650px)" srcset="computer.png">',
'  <source media="(min-width:465px)" srcset="clock.png">',
'  <img src="mobile.png" alt="mobile" style="width:auto;">',
'</picture>',
'',
'<p>Try to resize the window.</p>',
'',
'</body>',
'</html>'
].join('\n');