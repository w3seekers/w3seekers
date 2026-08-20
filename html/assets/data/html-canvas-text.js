var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<canvas id="myCanvas" height="100" width="100" style="border: 1px solid black">',
'  Your browser does not support the HTML canvas tag.',
'</canvas>',
'',
'<script>',
'let c = document.getElementById("myCanvas");',
'let ctx = c.getContext("2d");',
'ctx.font = "16px Arial";',
'ctx.fillText("Hello World", 10, 50);',
'</script>',
'',
'</body>',
'</html>'
].join('\n');