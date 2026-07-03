import "./NotificationDrawer.css";

import { X } from "lucide-react";

import { useNotifications } from "../../context/NotificationContext";

function NotificationDrawer(){

const{

drawerOpen,

setDrawerOpen,

notifications,

markAsRead,

markAllRead,

clearNotifications

}=useNotifications();

return(

<div className={`drawer ${drawerOpen?"open":""}`}>

<div className="drawer-header">

<h2>🚨 Alert Center</h2>

<X

size={22}

className="close"

onClick={()=>setDrawerOpen(false)}

/>

</div>

<div className="drawer-actions">

<button onClick={markAllRead}>

Mark all Read

</button>

<button onClick={clearNotifications}>

Clear

</button>

</div>

<div className="drawer-list">

{

notifications.map(item=>(

<div

key={item.id}

className={`notification-item ${item.read?"":"unread"}`}

onClick={()=>markAsRead(item.id)}

>

<div

className="risk"

style={{

background:item.color

}}

></div>

<div>

<h4>{item.title}</h4>

<p>{item.country}</p>

<small>{item.createdAt}</small>

</div>

</div>

))

}

{

notifications.length===0 &&

<div className="empty">

No Active Alerts

</div>

}

</div>

</div>

);

}

export default NotificationDrawer;