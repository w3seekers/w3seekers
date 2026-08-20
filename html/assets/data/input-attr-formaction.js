var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The input Element formaction Attribute</h1>',
'',
'<form action="action.php">',
'  <label for="fname">First name:</label>',
'  <input type="text" id="fname" name="fname"><br><br>',
'  <label for="lname">Last name:</label>',
'  <input type="text" id="lname" name="lname"><br><br>',
'  <input type="submit" value="Submit">',
'  <input type="submit" formaction="action2.php" value="Submit to another page">',
'</form>',
'',
'</body>',
'</html>'
].join('\n');