import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';
import ArticleIcon from '@mui/icons-material/Article';
import CommentIcon from '@mui/icons-material/Comment';
import PhotoAlbumIcon from '@mui/icons-material/PhotoAlbum';
import PhotoIcon from '@mui/icons-material/Photo';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import PeopleIcon from '@mui/icons-material/People';
import DashboardIcon from '@mui/icons-material/Dashboard';

const menuItems = [
  { text: 'Dashboard', path: '/', icon: <DashboardIcon /> },
  { text: 'Posts', path: '/posts', icon: <ArticleIcon /> },
  { text: 'Comments', path: '/comments', icon: <CommentIcon /> },
  { text: 'Albums', path: '/albums', icon: <PhotoAlbumIcon /> },
  { text: 'Photos', path: '/photos', icon: <PhotoIcon /> },
  { text: 'Todos', path: '/todos', icon: <CheckBoxIcon /> },
  { text: 'Users', path: '/users', icon: <PeopleIcon /> },
];

const Sidebar = () => (
  <Drawer
    variant="permanent"
    anchor="left"
    sx={{ width: 240, flexShrink: 0, '& .MuiDrawer-paper': { width: 240, boxSizing: 'border-box' } }}
  >
    <List>
      {menuItems.map((item, index) => (
        <ListItem button key={index} component={Link} to={item.path}>
          <ListItemIcon>{item.icon}</ListItemIcon>
          <ListItemText primary={item.text} />
        </ListItem>
      ))}
    </List>
  </Drawer>
);

export default Sidebar;
