var scriptUrl = 'https://devhost.dev.localhost:7014/';
var url = new URL(scriptUrl);
var blazorHostUrl = url.origin;

const importMap = {
    imports: {
        [`${window.location.origin}/_content/`]:
            `${blazorHostUrl}/_content/`
    }
}

const importMapJson = JSON.stringify(importMap);
const scriptimportmap = document.createElement('script');
scriptimportmap.type = 'importmap';
scriptimportmap.textContent = importMapJson;
document.head.appendChild(scriptimportmap);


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
