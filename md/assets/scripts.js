
addScript('assets/toastui-editor-all.min.js' );
//addScript( 'https://uicdn.toast.com/editor/latest/toastui-editor-all.min.js' );

(function() {
var parameters = location.search.substring(1).split("&");
var temp = parameters[0].split("=");
l = unescape(temp[1]);
addScript( 'assets/data/'+l+'.js' );
})();



function addScript( src ) {
	var s = document.createElement( 'script' );
	s.type = 'text/javascript';
	s.src = src;
	document.body.appendChild( s );
}

window.onload = function(){

if (innerWidth < 320) {
const editor = new toastui.Editor({
        el: document.querySelector('#editor'),
        previewStyle: 'tab',
        height: innerHeight +'px',
        placeholder: 'Please enter Markdown.',
        initialValue: content
      });
}
else {
const editor = new toastui.Editor({
        el: document.querySelector('#editor'),
        previewStyle: 'vertical',
        height: innerHeight + 'px',
        placeholder: 'Please enter Markdown.',
        initialValue: content
      });
}
}