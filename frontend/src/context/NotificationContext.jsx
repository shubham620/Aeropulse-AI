import {
  createContext,
  useContext,
  useState,
  useCallback,
} from "react";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {

  const [notifications, setNotifications] = useState([]);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const addNotification = useCallback((event) => {

    const notification = {

      id: Date.now() + Math.random(),

      ...event,

      read:false,

      createdAt:new Date().toLocaleTimeString(),

    };

    setNotifications(prev=>[

      notification,

      ...prev,

    ]);

  },[]);

  const markAsRead=id=>{

    setNotifications(prev=>

      prev.map(n=>

        n.id===id

        ?{

          ...n,

          read:true

        }

        :n

      )

    );

  };

  const markAllRead=()=>{

    setNotifications(prev=>

      prev.map(n=>({

        ...n,

        read:true

      }))

    );

  };

  const removeNotification=id=>{

    setNotifications(prev=>

      prev.filter(n=>n.id!==id)

    );

  };

  const clearNotifications=()=>{

    setNotifications([]);

  };

  return(

    <NotificationContext.Provider

      value={{

        notifications,

        addNotification,

        removeNotification,

        markAsRead,

        markAllRead,

        clearNotifications,

        drawerOpen,

        setDrawerOpen

      }}

    >

      {children}

    </NotificationContext.Provider>

  );

}

export const useNotifications=()=>useContext(NotificationContext);