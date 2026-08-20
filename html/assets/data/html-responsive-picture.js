var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<picture>',
`  <source srcset="img-boy.jpg" media="(max-width: 300px)">`,
'  <source srcset="img-sunset.jpg" media="(max-width: 900px)">',
`  <img src="img-sunset.jpg" alt="sunset" >`,
`</picture>`,
'',
'<p>Resize to browse to see the changes.</p>',
'',
'</body>',
'</html>'
].join('\n');