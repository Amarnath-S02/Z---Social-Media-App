import React from 'react'
import RssFeedIcon from '@mui/icons-material/RssFeed';
import SchoolIcon from '@mui/icons-material/School';
import ChatIcon from '@mui/icons-material/Chat';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import GroupIcon from '@mui/icons-material/Group';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import EventIcon from '@mui/icons-material/Event';

import "./sidebar.css"

const Sidebar = () => {
  return (
    <div className="sidebar-container">
        <div className="sidebarWrapper">
           <ul className="sidebarList">
             <li className="sidebaeListItem">
                <RssFeedIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Feed
                </span>
             </li>
              <li className="sidebaeListItem">
                <ChatIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Chats
                </span>

            </li>
                 <li className="sidebaeListItem">
                <PlayCircleIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                   Videos
                </span>
             </li>
              <li className="sidebaeListItem">
                <GroupIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Groups
                </span>
             </li>
              <li className="sidebaeListItem">
                <BookmarkIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Bookmarks
                </span>
             </li>
              <li className="sidebaeListItem">
                <HelpOutlineIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Questions
                </span>
             </li>
              <li className="sidebaeListItem">
                <WorkOutlineIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Jobs
                </span>
             </li>
              <li className="sidebaeListItem">
                <EventIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Events
                </span>
             </li>
              <li className="sidebaeListItem">
                <SchoolIcon className='sidebarIcon'/>
                <span className="sidebarListItemText">
                    Courses
                </span>
             </li>
           
           </ul>
           <button className="sidebarButton">
            Show More
           </button>
           <hr className="sidebarHr" />
           <ul className="sidebarFriendList">
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
             <li className="sidebarFriend">
                <img className=" sidebarFriendImg"src="/assets/person/2.jpeg" alt="" />
                <spa className="sidebarFriendName">Amar</spa>
             </li>
            </ul>
        </div>
    </div>
  )
}

export default Sidebar