var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The input Element pattern Attribute</h1>',
'',
'<form action="action.php">',
'  <label for="phone">Enter your phone number:</label>',
'  <input type="tel" id="phone" name="phone" pattern="[0-9]{3}-[0-9]{2}-[0-9]{5}"><br>',
'  <p>Format: 123-45-67890</p>',
'  <input type="submit" value="Submit">',
'</form>',
'',
'</body>',
'</html>'
].join('\n');