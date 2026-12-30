"use strict";(()=>{var g=e=>PluginAPI.registerIssueProvider(e),s=(e,n)=>{try{return PluginAPI.translate(e,n)}catch{return e}},u=e=>e,m=async(e,n=()=>!0)=>{try{return n(await e())}catch{return!1}};var y={authorField:"author",bodyField:"body",createdField:"created",avatarField:"avatarUrl"},I=({issueField:e="state",done:n="closed",open:i="open",isDone:r=t=>t===n}={})=>({taskField:"isDone",issueField:e,defaultDirection:"pullOnly",toIssueValue:t=>t?n:i,toTaskValue:r});var P=(...e)=>n=>Object.fromEntries(e.map(i=>[i,n[i]]));var b="https://api.linear.app/graphql",w=["completed","canceled"],p=["backlog","unstarted","started"],k=`
  query SearchIssues(
    $first: Int!
    $stateTypes: [String!]!
    $team: TeamFilter
    $project: NullableProjectFilter
  ) {
    viewer {
      assignedIssues(
        first: $first,
        filter: {
          state: { type: { in: $stateTypes } },
          team: $team,
          project: $project
        }
      ) {
        nodes {
          id identifier number title updatedAt url
          state { id name type }
          parent { id }
        }
      }
    }
  }
`,R=`
  query GetIssue($id: String!) {
    issue(id: $id) {
      id identifier number title description priority
      createdAt updatedAt completedAt canceledAt dueDate url
      state { id name type }
      team { id name key }
      assignee { id name avatarUrl }
      creator { id name }
      labels(first: 50) { nodes { id name color } }
      comments(first: 50) {
        nodes { id body createdAt user { id name avatarUrl } }
      }
    }
  }
`,S="query GetViewer { viewer { id name } }",E="query ListTeams { teams(first: 250) { nodes { id name key } } }",L="query ListProjects { projects(first: 250) { nodes { id name } } }",c=async(e,n,i)=>{let r=await e.post(b,{query:n,variables:i});if(r?.errors?.length)throw new Error(r.errors[0].message||"Linear GraphQL error");if(!r?.data)throw new Error("No data returned from Linear");return r.data},C=e=>({id:e.id,title:`${e.identifier} ${e.title}`,url:e.url,status:e.state?.name,parentId:e.parent?.id,identifier:e.identifier,stateType:e.state?.type}),f=async(e,n,i,r=p)=>{let t={first:50,stateTypes:r};n.teamId&&(t.team={id:{eq:n.teamId}}),n.projectId&&(t.project={id:{eq:n.projectId}});let l=(await c(i,k,t)).viewer?.assignedIssues?.nodes||[],d=e.trim().toLowerCase();return d&&(l=l.filter(o=>o.title.toLowerCase().includes(d)||o.identifier.toLowerCase().includes(d))),l.map(C)},A=(e,n,i,r)=>async(t,a)=>{let d=((await c(a,e,{}))[n]?.nodes||[]).map(o=>({label:r(o),value:o.id})).sort((o,T)=>o.label.localeCompare(T.label));return[{label:s(i),value:""},...d]},h=A(E,"teams","CFG.ALL_TEAMS",e=>`${e.name} (${e.key})`),_=A(L,"projects","CFG.ALL_PROJECTS",e=>e.name);g({configFields:[{key:"apiKey",type:"password",label:s("CFG.API_KEY"),required:!0},{key:"apiKeyHelp",type:"link",label:s("CFG.HOW_TO_GET_TOKEN"),url:"https://linear.app/settings/account/security"},{key:"teamId",type:"select",label:s("CFG.TEAM_ID"),options:[],loadOptions:h,advanced:!0},{key:"projectId",type:"select",label:s("CFG.PROJECT_ID"),options:[],loadOptions:_,advanced:!0},{key:"skipBacklogOnAutoImport",type:"checkbox",label:s("CFG.SKIP_BACKLOG_ON_AUTO_IMPORT"),advanced:!0}],getHeaders:e=>({"Content-Type":"application/json",Authorization:u(e).apiKey||""}),searchIssues(e,n,i){return f(e,u(n),i)},async getById(e,n,i){let t=(await c(i,R,{id:e})).issue;if(!t)throw new Error("No issue data returned from Linear");return{id:t.id,title:`${t.identifier} ${t.title}`,body:t.description||"",url:t.url,state:t.state?.name,lastUpdated:new Date(t.updatedAt).getTime(),assignee:t.assignee?.name,labels:(t.labels?.nodes||[]).map(a=>a.name),comments:(t.comments?.nodes||[]).filter(a=>!!a.user).map(a=>({author:a.user.name,body:a.body||"",created:new Date(a.createdAt).getTime(),avatarUrl:a.user.avatarUrl})),identifier:t.identifier,number:t.number,summary:`${t.identifier} ${t.title}`,stateType:t.state?.type,priority:t.priority,creator:t.creator?.name,createdAt:new Date(t.createdAt).getTime(),completedAt:t.completedAt?new Date(t.completedAt).getTime():void 0}},getIssueLink(){return""},testConnection:(e,n)=>m(()=>c(n,S,{})),getNewIssuesForBacklog(e,n){let i=u(e),r=i.skipBacklogOnAutoImport?p.filter(t=>t!=="backlog"):p;return f("",i,n,r)},issueDisplay:[{field:"summary",label:s("DISPLAY.SUMMARY"),type:"link",linkField:"url"},{field:"state",label:s("DISPLAY.STATE"),type:"text",hideEmpty:!0},{field:"priority",label:s("DISPLAY.PRIORITY"),type:"text",hideEmpty:!0},{field:"assignee",label:s("DISPLAY.ASSIGNEE"),type:"text",hideEmpty:!0},{field:"labels",label:s("DISPLAY.LABELS"),type:"list",hideEmpty:!0},{field:"body",label:s("DISPLAY.DESCRIPTION"),type:"markdown"}],commentsConfig:y,fieldMappings:[I({issueField:"stateType",done:"completed",open:"unstarted",isDone:e=>w.includes(e)})],extractSyncValues:P("stateType","title","body")});})();
