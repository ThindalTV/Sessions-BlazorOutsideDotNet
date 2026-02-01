var scriptUrl = 'https://devhost.dev.localhost:7014/';
var url = new URL(scriptUrl);
var blazorHostUrl = url.origin;

var blazorscript = document.createElement('script');
blazorscript.src = `${blazorHostUrl}/_framework/blazor.webassembly.js`;
blazorscript.type = 'text/javascript';

blazorscript.setAttribute('AutoStart', 'false');
blazorscript.onload = function () {
    Blazor.start({
        loadBootResource: function (type, name, defaultUri, integrity) {
            console.log(name);
            if (type === 'dotnetjs') {
                return `${blazorHostUrl}/_framework/${name}`;
            }
        }
    });
};

document.head.appendChild(blazorscript);
