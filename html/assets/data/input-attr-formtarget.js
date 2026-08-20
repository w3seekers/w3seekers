var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The input Element formtarget Attribute</h1>',
'',
'<form action="action.php">',
'  <label for="fname">First name:</label>',
'  <input type="text" id="fname" name="fname"><br><br>',
'  <label for="lname">Last name:</label>',
'  <input type="text" id="lname" name="lname"><br><br>',
'  <input type="submit" value="Submit">',
'  <input type="submit" formtarget="_blank" value="Submit in new window">',
'</form>',
'',
'</body>',
'</html>'
].join('\n');