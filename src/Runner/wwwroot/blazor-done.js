var scriptUrl = 'https://devhost.dev.localhost:7014/';
var url = new URL(scriptUrl);
var customElementBaseUrl = url.origin;
const importMap = {
    imports: {
        [`${window.location.origin}/_content/`]:
            `${customElementBaseUrl}/_content/`,
        [`${window.location.origin}/_framework/`]:
            `${customElementBaseUrl}/_framework/`,
    }
}

const importMapJson = JSON.stringify(importMap);
const scriptimportmap = document.createElement('script');
scriptimportmap.type = 'importmap';
scriptimportmap.textContent = importMapJson;
document.head.appendChild(scriptimportmap);

var blazorscript = document.createElement('script');
blazorscript.src = `${customElementBaseUrl}/_framework/blazor.webassembly.js`;
blazorscript.type = 'text/javascript';
blazorscript.setAttribute('AutoStart', 'false');
blazorscript.onload = function () {
    Blazor.start({
        loadBootResource: function (type, name, defaultUri, integrity) {
            if (defaultUri.includes('_content')) {
                var relativeUrl = defaultUri.split('_content/')[1];
                var baseUrl = `${customElementBaseUrl}/_content/${relativeUrl}`;
                console.log(`Loading resource: ${defaultUri} using map to ${baseUrl}.`);
                return fetch(baseUrl, {
                    cache: 'no-cache',
                    integrity: integrity
                });
            }

            switch (type) {
                case 'dotnetjs':
                case 'dotnetwasm':
                    console.log(defaultUri);
                    return `${customElementBaseUrl}/_framework/${name}`;
                    break;
                default:
                    break;
            }

            return fetch(`${customElementBaseUrl}/_framework/${name}`, {
                cache: 'no-cache',
                integrity: integrity
            });
        }
    })
};

document.head.appendChild(blazorscript);