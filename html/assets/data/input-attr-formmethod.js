var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The input Element formmethod Attribute</h1>',
'',
'<form action="action.php" method="post">',
'  <label for="fname">First name:</label>',
'  <input type="text" id="fname" name="fname"><br><br>',
'  <label for="lname">Last name:</label>',
'  <input type="text" id="lname" name="lname"><br><br>',
'  <input type="submit" formmethod="get" value="Submit as get">',
'</form>',
'',
'</body>',
'</html>'
].join('\n');