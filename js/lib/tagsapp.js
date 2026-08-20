!function(){"use strict";var c,e="object"==typeof self&&self.self===self&&self||"object"==typeof global&&global.global===global&&global||this||{},u={};function d(e){this.type="iHTML",this.html=e||"",this.events=[]}function i(e,t){if(!(this instanceof i))return new i(e,onEnd,onFound);this.tokenizers=e.splice?e:[e],t&&(this.doBuild=t)}function o(e){for(var t=0;t<e.length;t++)e[t].trigger("j2h.ready")}function s(e,t){for(var n=[],a=0;a<t.length;a++){var r=t[a],o=e.find("[-j2h-e='"+r.id+"']");if(0===o.length)throw"jquery.json2html was unable to attach event "+r.id+" to DOM";c(o).removeAttr("-j2h-e"),"ready"===r.type&&(r.type="j2h.ready"),r.data.action=r.action,c(o).on(r.type,r.data,function(e){"function"===b((e.data.event=e).data.action)&&e.data.action.call(c(this),e.data)}),"j2h.ready"===r.type&&n.push(c(o))}return n}function h(e,t,n,a,r){var o=new d;switch(b(e,!0)){case"array":for(var c=e.length,i=0;i<c;++i)o.append(p(e[i],t,n,i,r));break;case"undefined":case"null":break;default:o.append(p(e,t,n,a,r))}return o}function p(e,t,n,a,r){var o=new d;switch(b(t,!0)){case"array":for(var c=t.length,i=0;i<c;++i)o.append(p(e,t[i],n,a));break;case"object":"function"!==b(t.obj)||r?t["[]"]?o.append(function(e,t,n,a,r){var o,c=new d,i={template:void 0,name:void 0};for(o in n)switch(o){case"[]":var s=f(e||t,n,o,a,r);a.components&&(i.template=a.components[s]),i.template||(i.template=u[s]);break;case"html":"object"===b(n.html)&&(a.$ihtml=h(t,n.html,a,r))}return"object"!==b(i.template)||c.append(h(t,i.template,a)),c}(r,e,t,n,a)):o.append(function(e,t,n,a,r){var o,c=new d,i=new d,s="<>";for(o in n)switch(o){case"tag":s="tag";case"<>":c.name=f(e||t,n,s,a,r),c.appendHTML("<"+c.name);break;case"obj":break;case"text":m(n[o])||i.appendHTML(json2html.toText(f(t,n,o,a,r)));break;case"children":case"html":switch(b(n[o],!0)){case"array":i.append(h(t,n[o],a,r));break;case"function":var u=n[o].call(t,t,r,a.data,a.$ihtml);switch(b(u,!0)){case"object":"iHTML"===u.type&&i.append(u);break;case"function":case"undefined":case"null":break;case"array":i.appendHTML(u.toString());break;default:i.appendHTML(u)}break;default:i.appendHTML(f(t,n,o,a,r))}break;default:var p,l=!1;2<o.length&&"on"===o.substring(0,2).toLowerCase()&&("ihtml"===a.output&&(p={obj:t,data:a.data,index:r},u=function(){function e(){return(65536*(1+Math.random())|0).toString(16).substring(1)}return e()+e()}(),c.events.push({id:u,type:o.substring(2),data:p,action:n[o]}),c.appendHTML(" -j2h-e='"+u+"'")),l=!0),l||void 0!==(l=f(t,n,o,a,r))&&(l="string"==typeof l?'"'+l.replace(/"/g,"&quot;")+'"':l,c.appendHTML(" "+o+"="+l))}c.name?!function(e){switch(e){case"area":case"base":case"br":case"col":case"command":case"embed":case"hr":case"img":case"input":case"keygen":case"link":case"meta":case"param":case"source":case"track":case"wbr":return!0;default:return!1}}(c.name)?(c.appendHTML(">"),c.append(i),c.appendHTML("</"+c.name+">")):c.appendHTML("/>"):c.append(i);return c}(r,e,t,n,a)):(r=e,e=t.obj.call(e,e,a),o.append(h(e,t,n,a,r)))}return o}function f(n,e,t,a,r){var o="",e=e[t];switch(b(e,!0)){case"function":switch(b(n)){case"object":return e.call(n,n,r,a.data);case"function":case"undefined":case"null":return"";default:t={value:n,index:r,data:a.data};return e.call(t,t,r,a.data)}break;case"string":o=function(e,a){let t=new i([/\${([\w\.\,]+)}/],function(e,t,n){return t?e.replace(n,a):e});return t.parse(e).join("")}(e,function(e,t){switch(b(n)){case"object":return function(e,t){for(var n=t.split("."),a=e,r=n.length,o=0;o<r&&!(0<n[o].length&&null==(a=a[n[o]]));++o);return null==a?"":a}(n,t);case"function":case"undefined":case"null":return"";default:switch(t){case"value":return n;case"index":return null==r?"":r}}});break;case"null":case"undefined":case"object":o="";break;default:o=e.toString()}return o}function m(e){return"[object Array]"===Object.prototype.toString.call(e)}function b(e,t){var n=typeof e;if("object"==n){if(null===e)return"null";if(t&&m(e))return"array"}return n}d.prototype.append=function(e){return e&&"iHTML"===e.type&&(this.html+=e.html,this.events=this.events.concat(e.events)),this},d.prototype.appendHTML=function(e){this.html+=e},d.prototype.toJSON=function(){return{html:this.html,events:this.events}},i.prototype.parse=function(e){for(this.src=e,this.ended=!1,this.tokens=[];this.next(),!this.ended;);return this.tokens},i.prototype.build=function(e,t){e&&this.tokens.push(this.doBuild?this.doBuild(e,t,this.tkn):e)},i.prototype.next=function(){var e,t=this;t.findMin(),e=t.src.slice(0,t.min),t.build(e,!1),t.src=t.src.slice(t.min).replace(t.tkn,function(e){return t.build(e,!0),""}),t.src||(t.ended=!0)},i.prototype.findMin=function(){var e,t,n=this,a=0;for(n.min=-1,n.tkn="";void 0!==(e=n.tokenizers[a++]);)-1!=(t=n.src[e.test?"search":"indexOf"](e))&&(-1==n.min||t<n.min)&&(n.tkn=e,n.min=t);-1==n.min&&(n.min=n.src.length)},e.json2html={version:"2.1.0",render:function(t,e,n){var a=new d,r={output:"html"};n&&(n.events&&(r.output="ihtml"),r.components=n.components,r.data=n.data,n.output&&(r.output=n.output));var o=t;if("string"==typeof t)try{o=JSON.parse(t)}catch(e){o=t}return t=o,"object"===b(e)&&"object"===b(t)&&(a=h(t,e,r)),"ihtml"!==r.output?a.html:a},component:{add:function(e,t){switch(typeof e){case"object":u=function(){for(var e={},t=arguments.length,n=0;n<t;n++)for(var a in arguments[n])e[a]=arguments[n][a];return e}(u,e);break;case"string":u[e]=t}},get:function(e){return u[e]}},iHTML:d,toText:function(e){return null==e?"":e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\"/g,"&quot;").replace(/\'/g,"&#39;").replace(/\//g,"&#x2F;")}},e.json2html.transform=e.json2html.render,"object"==typeof window&&window.jQuery&&((c=window.jQuery).json2html=function(e,t,n){if("undefined"!=typeof json2html){var a={output:"ihtml"};switch(n&&(n.eventData&&(a.data=a.eventData),a.components=n.components,a.data=n.data,n.output&&(a.output=n.output)),a.output){case"json2html":case"ihtml":a.output="ihtml"}return json2html.render(e,t,a)}},c.fn.json2html=function(n,a,e){if("undefined"!=typeof json2html){var r={output:"ihtml",method:"append"};return e&&(e.eventData&&(r.data=r.eventData),e.method&&(r.method=e.method),e.prepend&&(r.method="prepend"),e.replace&&(r.method="replace"),e.append&&(r.method="append"),r.components=e.components,r.data=e.data),this.each(function(){var e,t,e=(e=json2html.render(n,a,r),t=c(document.createElement("i")).html(e.html),e=s(c(t),e.events),{parent:c(t).children(),ready:e});switch(r.method){case"replace":c.fn.replaceWith.call(c(this),e.parent);break;case"prepend":c.fn.prepend.call(c(this),e.parent);break;default:c.fn.append.call(c(this),e.parent)}o(e.ready)})}},c.fn.j2hHydrate=function(e){return this.each(function(){o(s(c(this),e))})})}();

let header = [
  {"<>":"div","style":"display:none;position:absolute;z-index:4;right:52px;height:44px;background-color:#282A35;letter-spacing:normal;","id":"googleSearch","html":[
  {"<>":"div","class":"gcse-search","html":""}
  ]},
  {"<>":"div","class":"header-left","html":[
      {"<>":"a","href":"javascript:void(0);","id":"menu","html":""},
      {"<>":"a","href":"javascript:void(0);","id":"logo","html":""}
    ]},
  {"<>":"div","class":"header-right","html":[
      {"<>":"div","class":"dropdown","html":[
          {"<>":"a","href":"javascript:void(0);","id":"donate","html":""},
          {"<>":"div","id":"dropdown1","class":"dropdown-content","html":[
          {"<>":"a","href":"https://www.paypal.com/paypalme/w3seekers","target":"_blank","html":"PayPal"},
          {"<>":"a","href":"https://www.patreon.com/w3seekers","target":"_blank","html":"Patreon"}
          ]},
        ]},
/*      {"<>":"a","href":"javascript:void(0);","id":"print","html":""},
      {"<>":"a","href":"javascript:void(0);","id":"translate","html":""},*/
      {"<>":"a","href":"javascript:void(0);","id":"search","html":""}
    ]},
{"<>":"div","id":"sidenav","html":[
    {"<>":"a","href":"javascript:void(0);","id":"logo2","html":""},
    {"<>":"div","class":"sidenavlink","id":"sidenavlink","html":[
    
    
    {"<>":"h2","html":"JS Tutorial"},
    {"<>":"a","href":"index.html","html":"JS HOME"},
    {"<>":"a","href":"js-intro.html","html":"JS Introduction"},
    {"<>":"a","href":"js-implementation.html","html":"JS Implementation"},
    {"<>":"a","href":"js-comments.html","html":"JS Comments"},
    {"<>":"a","href":"js-output.html","html":"JS Output"},
    {"<>":"a","href":"js-statements.html","html":"JS Statements"},
    {"<>":"a","href":"js-syntax.html","html":"JS Syntax"},
    {"<>":"a","href":"js-variables.html","html":"JS Variables"},
    {"<>":"a","href":"js-let.html","html":"JS Let"},
    {"<>":"a","href":"js-const.html","html":"JS Const"},
    {"<>":"a","href":"js-data-types.html","html":"JS Data Types"},
    {"<>":"a","href":"js-operators.html","html":"JS Operators"},
    {"<>":"a","href":"js-functions.html","html":"JS Functions"},
    {"<>":"a","href":"js-objects.html","html":"JS Objects"},
    {"<>":"a","href":"js-events.html","html":"JS Events"},
    {"<>":"a","href":"js-strings.html","html":"JS Strings"},
    {"<>":"a","href":"js-string-methods.html","html":"JS String Methods"},
    {"<>":"a","href":"js-string-search.html","html":"JS String Search"},
    {"<>":"a","href":"js-numbers.html","html":"JS Numbers"},
    {"<>":"a","href":"js-number-methods.html","html":"JS Number Methods"},
    {"<>":"a","href":"js-arrays.html","html":"JS Arrays"},
    {"<>":"a","href":"js-date-and-time.html","html":"JS Date and Time"},
    {"<>":"a","href":"js-date-and-time-methods-.html","html":"JS Date and Time Methods"},
    {"<>":"a","href":"js-math.html","html":"JS Math"},
    {"<>":"a","href":"js-if-else.html","html":"JS If Else"},
    {"<>":"a","href":"js-swith.html","html":"JS Switch"},
    {"<>":"a","href":"js-loop-for.html","html":"JS Loop For"},
    {"<>":"a","href":"js-loop-for-in.html","html":"JS Loop For In"},
    {"<>":"a","href":"js-loop-for-of.html","html":"JS Loop For Of"},
    {"<>":"a","href":"js-loop-while.html","html":"JS Loop While"},
    {"<>":"a","href":"js-break.html","html":"JS Break"},
    {"<>":"a","href":"js-iterables.html","html":"JS Iterables"},
    {"<>":"a","href":"js-sets.html","html":"JS Sets"},
    {"<>":"a","href":"js-maps.html","html":"JS Maps"},
    {"<>":"a","href":"js-typeof.html","html":"JS Typeof"},
    {"<>":"a","href":"js-type-conversion.html","html":"JS Type Conversion"},
    {"<>":"a","href":"js-bitwise.html","html":"JS Bitwise"},
    {"<>":"a","href":"js-shift.html","html":"JS Shift"},
    {"<>":"a","href":"js-regexp.html","html":"JS RegExp"},
    {"<>":"a","href":"js-errors.html","html":"JS Errors"},
    {"<>":"a","href":"js-scope.html","html":"JS Scope"},
    {"<>":"a","href":"js-hoisting.html","html":"JS Hoisting"},
    {"<>":"a","href":"js-strict-mode.html","html":"JS Strict Mode"},
    {"<>":"a","href":"js-this-keyword.html","html":"JS this Keyword"},
    {"<>":"a","href":"js-arrow-function.html","html":"JS Arrow Function"},
    {"<>":"a","href":"js-classes.html","html":"JS Classes"},
    {"<>":"a","href":"js-modules.html","html":"JS Modules"},
    {"<>":"a","href":"js-json.html","html":"JS JSON"},
    {"<>":"a","href":"js-debugging.html","html":"JS Debugging"},
    {"<>":"a","href":"js-best-practices.html","html":"JS Best Practices"},
    {"<>":"a","href":"js-reserved-words.html","html":"JS Reserved Words"},
    
    {"<>":"h2","html":"JS Versions"},
    {"<>":"a","href":"js-versions.html","html":"JS Versions"},
    {"<>":"a","href":"js-es5.html","html":"JS 2009 (ES5)"},
    {"<>":"a","href":"js-es6.html","html":"JS 2015 (ES6)"},
    {"<>":"a","href":"js-es7.html","html":"JS 2016 (ES7)"},
    {"<>":"a","href":"js-es8.html","html":"JS 2017 (ES8)"},
    {"<>":"a","href":"js-es9.html","html":"JS 2018 (ES9)"},
    {"<>":"a","href":"js-es10.html","html":"JS 2019 (ES10)"},
    {"<>":"a","href":"js-es11.html","html":"JS 2020 (ES11)"},
    {"<>":"a","href":"js-es12.html","html":"JS 2021 (ES12)"},
    {"<>":"a","href":"js-es13.html","html":"JS 2022 (ES13)"},
    
    {"<>":"h2","html":"JS Objects"},
    {"<>":"a","href":"js-object-intro.html","html":"Object Introduction"},
    {"<>":"a","href":"js-object-properties.html","html":"Object Properties"},
    {"<>":"a","href":"js-object-methods.html","html":"Object Methods"},
    {"<>":"a","href":"js-object-display.html","html":"Object Display"},
    {"<>":"a","href":"js-object-accessors.html","html":"Object Accessors"},
    {"<>":"a","href":"js-object-constructors.html","html":"Object Constructors"},
    {"<>":"a","href":"js-object-prototypes.html","html":"Object Prototypes"},
    {"<>":"a","href":"js-object-iterables.html","html":"Object Iterables"},
    {"<>":"a","href":"js-object-advanced.html","html":"Object Advanced"},
    
    {"<>":"h2","html":"JS Arrays"},
    {"<>":"a","href":"js-array-intro.html","html":"Array introduction"},
    {"<>":"a","href":"js-array-methods.html","html":"Array Methods"},
    {"<>":"a","href":"js-array-sort.html","html":"Array Sort"},
    {"<>":"a","href":"js-array-iteration.html","html":"Array Iteration"},
    {"<>":"a","href":"js-array-spreading.html","html":"Array Spreading"},
    
    {"<>":"h2","html":"JS Functions"},
    {"<>":"a","href":"js-function-intro.html","html":"Function Introduction"},
    {"<>":"a","href":"js-function-parameters.html","html":"Function Parameters"},
    {"<>":"a","href":"js-function-methods.html","html":"Function Methods"},
    {"<>":"a","href":"js-function-advanced.html","html":"Function Advanced"},
    
    {"<>":"h2","html":"JS Classes"},
    {"<>":"a","href":"js-class-intro.html","html":"Class Introduction"},
    {"<>":"a","href":"js-class-constructor.html","html":"Class Constructor"},
    {"<>":"a","href":"js-class-fields.html","html":"Class Fields"},
    {"<>":"a","href":"js-class-methods.html","html":"Class Methods"},
    {"<>":"a","href":"js-class-static.html","html":"Class Static"},
    {"<>":"a","href":"js-class-inheritance.html","html":"Class Inheritance"},
    {"<>":"a","href":"js-class-slots.html","html":"Class Slots"},
    {"<>":"a","href":"js-class-subclassing.html","html":"Class Subclassing"},
    {"<>":"a","href":"js-class-prototype.html","html":"Class Prototype"},
    
    {"<>":"h2","html":"JS HTML DOM"},
    {"<>":"a","href":"js-htmldom-intro.html","html":"DOM Introduction"},
    {"<>":"a","href":"js-htmldom-document.html","html":"DOM Document"},
    {"<>":"a","href":"js-htmldom-html.html","html":"DOM HTML"},
    {"<>":"a","href":"js-htmldom-events.html","html":"DOM Events"},
    {"<>":"a","href":"js-htmldom-navigation.html","html":"DOM Navigation"},
    {"<>":"a","href":"js-htmldom-nodes.html","html":"DOM Nodes"},
    
    {"<>":"h2","html":"JS Browser BOM"},
    {"<>":"a","href":"js-bom-window.html","html":"JS Window"},
    {"<>":"a","href":"js-bom-screen.html","html":"JS Screen"},
    {"<>":"a","href":"js-bom-location.html","html":"JS Location"},
    {"<>":"a","href":"js-bom-history.html","html":"JS History"},
    {"<>":"a","href":"js-bom-navigator.html","html":"JS Navigator"},
    {"<>":"a","href":"js-bom-popup-alert.html","html":"JS Popup Alert"},
    {"<>":"a","href":"js-bom-timing.html","html":"JS Timing"},
    {"<>":"a","href":"js-bom-cookies.html","html":"JS Cookies"},
    
    {"<>":"h2","html":"JS Web APIs"},
    {"<>":"a","href":"js-web-api-intro.html","html":"Web API Intro"},
    {"<>":"a","href":"js-web-forms-api.html","html":"Web Forms API"},
    {"<>":"a","href":"js-web-history-api.html","html":"Web History API"},
    {"<>":"a","href":"js-web-storage-api.html","html":"Web Storage API"},
    {"<>":"a","href":"js-web-worker-api.html","html":"Web Worker API"},
    {"<>":"a","href":"js-web-fetch-api.html","html":"Web Fetch API"},
    {"<>":"a","href":"js-web-geolocation-api.html","html":"Web Geolocation API"},
    
    {"<>":"h2","html":"JS Library jQuery"},
    {"<>":"a","href":"js-jquery-intro.html","html":"jquery Introduction"},
    {"<>":"a","href":"js-jquery-selectors.html","html":"jquery Selectors"},
    {"<>":"a","href":"js-jquery-html.html","html":"jquery HTML"},
    {"<>":"a","href":"js-jquery-css.html","html":"jquery CSS"},
    {"<>":"a","href":"js-jquery-dom.html","html":"jquery DOM"},
    
    {"<>":"h2","html":"JS JSON"},
    {"<>":"a","href":"js-json-intro.html","html":"JSON Intro"},
    {"<>":"a","href":"js-json-data-type.html","html":"JSON Data Types"},
    {"<>":"a","href":"js-json-methods.html","html":"JSON Methods"},
    {"<>":"a","href":"js-json-objects.html","html":"JSON Objects"},
    {"<>":"a","href":"js-json-arrays.html","html":"JSON Arrays"},
    {"<>":"a","href":"js-json-server.html","html":"JSON Server"},
    {"<>":"a","href":"js-json-xml.html","html":"JSON vs XML"},
    
    {"<>":"h2","html":"JS AJAX"},
    {"<>":"a","href":"js-ajax-intro.html","html":"AJAX Intro"},
    {"<>":"a","href":"js-ajax-xmlhttp.html","html":"AJAX XMLHttp"},
    {"<>":"a","href":"js-ajax-request.html","html":"AJAX Request"},
    {"<>":"a","href":"js-ajax-response.html","html":"AJAX Response"},
    {"<>":"a","href":"js-ajax-xml.html","html":"AJAX XML File"},
    
    {"<>":"h2","html":"Js Modules"},
    {"<>":"a","href":"js-modules-intro.html","html":"Modules Introduction"},
    {"<>":"a","href":"js-modules-ecmascript.html","html":"Modules ES6"},
    {"<>":"a","href":"js-modules-named.html","html":"Modules Named"},
    {"<>":"a","href":"js-modules-default.html","html":"Modules default"},
    
    {"<>":"br"}
    ]}
  ]},
  {"<>":"div","id":"sidennavbg","html":""}
]
document.getElementById("header").innerHTML = json2html.render({},header);

var subNav = [
  {"<>":"div","id":"loading-bar","class":"loading-bar","html":[
      {"<>":"div","html":""}
    ]},
  {"<>":"div","class":"slideNav","html":[
      {"<>":"a","href":"javascript:void(0);","id":"slideNavPrevious","html":""},
      {"<>":"div","class":"slideNavMenu","id":"slideNavContainer","html":[
			{"<>":"a","href":"/","html":" HOME"},
			{"<>":"a","href":"/md/","html":"Markdown"},
			{"<>":"a","href":"/html/","html":"HTML"},
			{"<>":"a","href":"/css/","html":"CSS"},
			{"<>":"a","href":"/js/","html":"JavaScript"},
			{"<>":"a","href":"/html/tags.html","html":"HTML Elements"},
			{"<>":"a","href":"/html/reference-attributes.html","html":"HTML Attributes"},
			{"<>":"a","href":"/css/css-reference.html","html":"CSS Reference"},
			{"<>":"a","href":"/css/css-selectors.html","html":"CSS Selectors"}

        ]},
      {"<>":"a","href":"javascript:void(0);","id":"slideNavNext","html":""}
    ]}
]

document.getElementById("subNav").innerHTML = json2html.render({}, subNav);


let topAds = [
  {"<>":"style","html":"#topAds {width:100%;max-width:100%;max-height:50px;margin-top: 15px;}.topads{width:300px;height:50px;margin:auto;}@media(min-width: 450px){.topads{width:320px;height:50px;}#topAds{max-height:50px;}}@media(min-width: 500px){.topads{width:468px;height: 60px;}#topAds{max-height:60px;}}@media(min-width: 800px){.topads{width:728px;height:90px;}#topAds{max-height:90px;}}@media(min-width: 1000px){.topads{width:970px;height:90px;}#topAds{max-height:90px;}}"},
  {"<>":"script","async":"","src":"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7353938062620718","crossorigin":"anonymous","html":""},
  {"<>":"ins","class":"adsbygoogle topads","style":"display:block;","data-ad-client":"ca-pub-7353938062620718","data-ad-slot":"7606684162","html":""},
  {"<>":"script","html":"(adsbygoogle = window.adsbygoogle || []).push({});"}
]
document.getElementById("topAds").innerHTML = json2html.render({}, topAds);

let midads = [
  {"<>":"style","html":"#midads{background:;min-height:320px;width:100%;}.midads{width:200px;height:200px;margin:auto;}@media(min-width: 240px){.midads{width:240px;height:400px;margin:auto;}#midads{min-height:400px;}}@media(min-width: 250px){.midads{width:250px;height:360px;margin:auto;}#midads{min-height:360px;}}@media(min-width: 300px){.midads{width:300px;height:280px;margin:auto;}#midads{min-height:300px;}}@media(min-width: 600px){.midads{width:580px;height:400px;margin:auto;}#midads{min-height:400px;}}"},
  {"<>":"script","async":"","src":"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7353938062620718","crossorigin":"anonymous","html":""},
  {"<>":"ins","class":"adsbygoogle midads","style":"display:block;","data-ad-client":"ca-pub-7353938062620718","data-ad-slot":"7606684162","html":""},
  {"<>":"script","html":"(adsbygoogle = window.adsbygoogle || []).push({});"}
]
document.getElementById("midads").innerHTML = json2html.render({}, midads);

let bottomAds = [
  {"<>":"style","html":"#bottomAds{width:100%;max-width:100%;max-height:50px;margin-top: 15px;}.bottomads{width:300px;height:50px;margin:auto;}@media(min-width: 450px){.bottomads{width:320px;height:50px;}#bottomAds{max-height:60px;}}@media(min-width: 500px){.bottomads{width:468px;height: 60px;}#bottomAds{max-height:60px;}}@media(min-width: 800px){.bottomads{width:728px;height:90px;}#bottomAds{max-height:90px;}}@media(min-width: 1000px){.bottomads{width:970px;height:90px;}#bottomAds{max-height:90px;}}"},
  {"<>":"script","async":"","src":"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7353938062620718","crossorigin":"anonymous","html":""},
  {"<>":"ins","class":"adsbygoogle bottomads","style":"display:block;","data-ad-client":"ca-pub-7353938062620718","data-ad-slot":"7606684162","html":""},
  {"<>":"script","html":"(adsbygoogle = window.adsbygoogle || []).push({});"}
]
document.getElementById("bottomAds").innerHTML = json2html.render({}, bottomAds);

var additionalData = [
{"<>":"div","class":"additionalData","html":[
    {"<>":"div","class":"report","html":[
        {"<>":"h3","html":"Report Error"},
        {"<>":"p","html":"If you want to report an error, bugs, or suggestion send us an e-mail:"},
        {"<>":"a","href":"mailto:help@w3seekers.com","html":"help@w3seekers.com"}
      ]},
    {"<>":"div","class":"additionalDatalearn","html":[
        {"<>":"div","html":[
            {"<>":"h3","html":"Markdown"},
            {"<>":"a","href":"/md/","html":"Learn Markdown"}
          ]},
        {"<>":"div","html":[
            {"<>":"h3","html":"HTML"},
            {"<>":"a","href":"/html/","html":"Learn HTML"},
            {"<>":"a","href":"/html/tags.html","html":"HTML Elements"},
            {"<>":"a","href":"/html/reference-attributes.html","html":"HTML Attributes Reference"},
            {"<>":"a","href":"/html/reference-deprecated.html","html":"Reference Deprecated Tags"},
            {"<>":"a","href":"/html/reference-global-attributes.html","html":"HTML Global Attributes"},
            {"<>":"a","href":"/html/reference-event-attributes.html","html":"HTML Event Attributes"}
          ]},
        {"<>":"div","html":[
            {"<>":"h3","html":"CSS"},
            {"<>":"a","href":"/css/","html":"Learn"},
            {"<>":"a","href":"/css/css-reference.html","html":"CSS Reference"},
            {"<>":"a","href":"/css/css-selectors.html","html":"CSS Selectors"},
            {"<>":"a","href":"/css/css-functions.html","html":"CSS Functions Reference"},
            {"<>":"a","href":"/css/css-default-values.html","html":"CSS Default Values"},
            {"<>":"a","href":"/css/css-grid.html","html":"Learn CSS Grid"}
          ]}
      ]}
  ]} 
]

document.getElementById("additionalData").innerHTML = json2html.render({}, additionalData);

var footer = [
  {"<>":"a","href":"javascript:void(0);","id":"footerTop","html":"Top"},
  {"<>":"div","class":"footerbrand","html":[
      {"<>":"a","href":"/","class":"footerbrandlink","html":""}
    ]},
  {"<>":"br","html":""},
  {"<>":"div","class":"footer","html":[
	{"<>":"div","class":"contain","html":[
	    {"<>":"div","class":"col","html":[
	        {"<>":"h1","html":"Company"},
	        {"<>":"ul","html":[
	            {"<>":"li","html":[
	                {"<>":"a","href":"/about/","html":"About"}
	              ]},
	            {"<>":"li","html":[
	                {"<>":"a","href":"/about/disclaimer.html","html":"Disclaimer"}
	              ]},
	            {"<>":"li","html":[
	                {"<>":"a","href":"/about/privacy-policy.com","html":"Privacy Policy"}
	              ]},
	            {"<>":"li","html":[
	                {"<>":"a","href":"/about/terms-conditions.html","html":"Terms and Conditions"}
	              ]}
	          ]}
	      ]},
	    {"<>":"div","class":"col","html":[
	        {"<>":"h1","html":"Follow Us"},
	        {"<>":"ul","html":[
	            {"<>":"li","html":[
	                {"<>":"a","href":"https://www.facebook.com/w3seekers","html":"facebook"}
	              ]},
	            {"<>":"li","html":[
	                {"<>":"a","href":"https://www.youtube.com/channel/UC0vWl0B4GVIlAyvUDdkpX4Q","html":"YouTube"}
	              ]},
	            {"<>":"li","html":[
	                {"<>":"a","href":"https://www.instagram.com/w3seekers","html":"Instagram"}
	              ]},
	            {"<>":"li","html":[
	                {"<>":"a","href":"https://www.twitter.com/W3seekers","html":"Twitter"}
	              ]}
	          ]}
	      ]},
	    {"<>":"div","class":"col","html":[
	        {"<>":"h1","html":"Learn"},
	        {"<>":"ul","html":[
	            {"<>":"li","html":[
	                {"<>":"a","href":"/html/","html":"HTML"}
	              ]}
	          ]},
	      ]},
	    {"<>":"div","class":"clearfix","html":""}
	  ]}
    ]},
  {"<>":"div","class":"copyright","html":"© 2021 https://www.w3seekers.com/ Some rights reserved"},
  {"<>":"div","class":"clearfix","html":""}
]

document.getElementById("footer").innerHTML = json2html.render({}, footer);