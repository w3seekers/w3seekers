var content = [
'This a simple footnote,[^1](#1) and this a long footnote.[^bignote](#bignote)',
'',
'<span id="1">1: This is the first footnote.</span>',
'',
'<span id="bignote">bignote: this second one with multiple paragraphs and code.</span>',
'',
'    Lorem Ipsum is simply dummy text...',
'',
'    `{ dummy code }`',
'',
'    Lorem Ipsum is simply dummy text...',
].join('\n');