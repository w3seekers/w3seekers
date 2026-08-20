var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The output Element form Attribute</h1>',
'',
'<form action="action.php" id="form1" oninput="result.value=parseInt(a.value)+parseInt(b.value)">',
'  <input type="range" id="b" name="b" value="50" /> +',
'  <input type="number" id="a" name="a" value="10" />',
'  <input type="submit">',
'</form>',
'=',
'<output form="form1" name="result" for="a b">50</output>',
'',
'</body>',
'</html>'
].join('\n');