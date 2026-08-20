var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The font Element</h1>',
'',
'<!--Not recommended-->',
'<p>This is the <font size="50" color="red" face="monaco,Verdana,Arial,sans-serif">wrong way</font> to style text.</p>',
'',
'<!--Recommended-->',
'<p>This is the <span style="font-size:50px; color:green; font-family:Verdana,Arial,sans-serif;">right way</span> to style text.</p>',
'',
'<p><b>Note:</b> The &lt;font&gt; element is not Supported in HTML5.</p>',
'',
'</body>',
'</html>'
].join('\n');