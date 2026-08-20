var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The output Element</h1>',
'',
'<form oninput="result.value=parseInt(a.value)+parseInt(b.value)">',
'  <input type="range" id="b" name="b" value="50" /> +',
'  <input type="number" id="a" name="a" value="10" /> =',
'  <output name="result" for="a b">50</output>',
'</form>',
'',
'</body>',
'</html>'
].join('\n');