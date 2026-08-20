var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The oninvalid Event Attribute</h1>',
'',
'<form action="action.php">',
`  Name: <input type="text" oninvalid="alert('You must enter this field!');" name="fname" required>`,
'  <input type="submit" value="Submit">',
'</form>',
'',
'<p>If you click on submit button without entering the text field, an alert message will fired.</p>',
'',
'<p><b>Note:</b> The oninvalid event is not supported in Internet explorer.</p>',
'',
'</body>',
'</html>'
].join('\n');