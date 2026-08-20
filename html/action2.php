<!DOCTYPE html>
<html lang="en">
<head>
	<title>Form action page</title>
	<meta charset="utf-8">
	<meta name="language" content="EN">
	<meta name="description" content="">
	<meta name="keywords" content=""/>
	<meta name="robots" content="noindex, nofollow">
	<meta name="distribution" content="Global">
	<link rel="icon" href="/favicon.ico" type="image/x-icon">
	<link rel="shortcut icon" type="image/ico" href="/favicon.ico">
	<meta name="robots" content="index,follow">
	<meta name="viewport" content="width=device-width, initial-scale=1">
<style type="text/css">
#out {
border: 1px solid #ddd;
padding: 8px 16px;
display: block;

}
</style>
</head>
<body>
<h1>Submitted Form Data</h1>
<p>Your input was received as:</p>
<p id="out"></p>
<p>The is only for demonstration purpose only</p>
<script language="JavaScript">
(function() {
	var parameters = location.search.substring(1).split("&");
	document.getElementById("out").innerHTML = parameters;
})();
</script>
</body>
</html>