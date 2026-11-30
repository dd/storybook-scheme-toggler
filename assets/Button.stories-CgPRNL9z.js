import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{B as s}from"./Button-DQvThe4B.js";const b={title:"Preview",component:s,tags:["autodocs"]},r={parameters:{layout:"centered"}},a={parameters:{layout:"fullscreen"},render:t=>e.jsxs("div",{className:"sbpst-scheme_preview",children:[e.jsx("div",{className:"sbpst-light",children:e.jsx(s,{...t})}),e.jsx("div",{className:"sbpst-dark",children:e.jsx(s,{...t})})]})},n={parameters:{layout:"fullscreen"},render:t=>e.jsxs("div",{className:"sbpst-scheme_preview sbpst-row",children:[e.jsx("div",{className:"sbpst-light",children:e.jsx(s,{...t})}),e.jsx("div",{className:"sbpst-dark",children:e.jsx(s,{...t})})]})},x=["Preview","SchemesPreviewColumn","SchemesPreviewRow"];var c,o,i;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
	parameters: { layout: 'centered' },
}`,...(i=(o=r.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};var d,m,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
	parameters: { layout: 'fullscreen' },
	render: (args) => (
		<div className="sbpst-scheme_preview">
			<div className="sbpst-light">
				<Button {...args} />
			</div>
			<div className="sbpst-dark">
				<Button {...args} />
			</div>
		</div>
	),
}`,...(l=(m=a.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var p,u,v;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
	parameters: { layout: 'fullscreen' },
	render: (args) => (
		<div className="sbpst-scheme_preview sbpst-row">
			<div className="sbpst-light">
				<Button {...args} />
			</div>
			<div className="sbpst-dark">
				<Button {...args} />
			</div>
		</div>
	),
}`,...(v=(u=n.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};export{r as Preview,a as SchemesPreviewColumn,n as SchemesPreviewRow,x as __namedExportsOrder,b as default};
