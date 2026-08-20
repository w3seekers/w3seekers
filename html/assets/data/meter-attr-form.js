var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The meter Element form Attribute</h1>',
'',
'<form action="action.php" id="form1">',
'  First name: <input type="text" name="fname"><br>',
'  <input type="submit" value="Submit">',
'</form>',
'',
'<label for="anna">Your score:</label>',
'<meter id="anna" form="form1" name="anna" min="0" low="40" high="95" max="100" value="80"></meter>',
'',
'</body>',
'</html>'
].join('\n');