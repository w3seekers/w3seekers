var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The button Element formtarget Attribute</h1>',
'',
'<form action="action.php" method="get">',
'	<label for="fname">First name:</label>',
'	<input type="text" id="fname" name="fname"><br><br>',
'	<label for="lname">Last name:</label>',
'	<input type="text" id="lname" name="lname"><br><br>',
'	<button type="submit" >Submit (default)</button>',
'	<button type="submit" formtarget="_blank">Submit to a new tab or window</button>',
'</form>',
'',
'</body>',
'</html>'
].join('\n');