var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The input Element formenctype Attribute</h1>',
'',
'<form action="action.php">',
'  <label for="fname">First name:</label>',
'  <input type="text" id="fname" name="fname"><br><br>',
'  <label for="lname">Last name:</label>',
'  <input type="text" id="lname" name="lname"><br><br>',
'  <input type="submit" value="Submit">',
'  <input type="submit" formenctype="text/plain" value="Submit as text/plain">',
'</form>',
'',
'</body>',
'</html>'
].join('\n');