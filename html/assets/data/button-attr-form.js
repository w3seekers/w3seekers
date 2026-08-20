var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The button Element form attribute</h1>',
'',
'<form action="action.php" method="get" id="formId">',
'	<label for="fname">First name:</label>',
'	<input type="text" id="fname" name="fname"><br><br>',
'	<label for="lname">Last name:</label>',
'	<input type="text" id="lname" name="lname">',
'</form>',
'',
'<button type="submit" form="formId" value="Submit">Submit</button>',
'',
'</body>',
'</html>'
].join('\n');