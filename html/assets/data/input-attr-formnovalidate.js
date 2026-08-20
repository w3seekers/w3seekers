var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The input Element formnovalidate Attribute</h1>',
'',
'<form action="action.php">',
'  <label for="fname">First name:</label>',
'  <input type="text" id="fname" name="fname" required><br><br>',
'  <label for="lname">Last name:</label>',
'  <input type="text" id="lname" name="lname" required><br><br>',
'  <input type="submit" value="Submit">',
'  <input type="submit" formnovalidate value="Submit without novalidate">',
'</form>',
'',
'</body>',
'</html>'
].join('\n');