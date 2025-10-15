import React, { useState } from "react";
import Nav from "react-bootstrap/Nav";
import { LinkContainer } from "react-router-bootstrap";
import {
  HouseDoor,
  Person,
  Envelope,
  Gear,
  QuestionCircle,
  List,
  Inbox,
  EnvelopeOpen,
  ChevronDown,
  ChevronRight,
  PersonPlus,
  Hourglass,
  ClockHistory,
} from "react-bootstrap-icons";
import RecommendasLogo from "../../assets/images/RecommendasLogo.png";

const Sidebar = ({ collapsed }) => {
  const [isLettersExpanded, setIsLettersExpanded] = useState(false);
  const [isInvitationsExpanded, setIsInvitationsExpanded] = useState(false);

  const menuItems = [
    { path: "/dashboard", icon: HouseDoor, label: "Dashboard" },
    { path: "/dashboard/inbox", icon: Inbox, label: "Inbox" },
    {
      path: "/dashboard/letters",
      icon: EnvelopeOpen,
      label: "Letters",
      hasDropdown: true,
      dropdownType: "letters",
      subItems: [
        {
          path: "/dashboard/letters/in-progress",
          icon: Hourglass,
          label: "Pending Invite",
          badge: 2,
        },
        {
          path: "/dashboard/letters/completed",
          icon: ClockHistory,
          label: "Completed",
          badge: 10,
        },
      ],
    },
    {
      path: "/dashboard/invitation",
      icon: PersonPlus,
      label: "Invitations",
      hasDropdown: true,
      dropdownType: "invitations",
      subItems: [
        {
          path: "/dashboard/invites/in-progress",
          icon: Hourglass,
          label: "Pending Invite",
          badge: 2,
        },
        {
          path: "/dashboard/invites/completed",
          icon: ClockHistory,
          label: "Completed",
          badge: 10,
        },
      ],
    },
    { path: "/dashboard/profile", icon: Person, label: "My Profile" },
    {
      path: "/dashboard/requests",
      icon: Envelope,
      label: "Requests",
      badge: 3,
    },
    {
      path: "/dashboard/recommendations",
      icon: List,
      label: "My Recommendations",
    },
    { path: "/dashboard/settings", icon: Gear, label: "Settings" },
    { path: "/help", icon: QuestionCircle, label: "Help Center" },
  ];

  // Toggle handlers (still usable for click if you want)
  const handleDropdownToggle = (dropdownType, value) => {
    if (dropdownType === "letters") {
      setIsLettersExpanded(value);
    } else if (dropdownType === "invitations") {
      setIsInvitationsExpanded(value);
    }
  };

  // Helpers for keyboard accessibility (open on focus, close on blur)
  const handleFocus = (dropdownType) => () =>
    handleDropdownToggle(dropdownType, true);
  const handleBlur = (dropdownType) => () =>
    handleDropdownToggle(dropdownType, false);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <img src={RecommendasLogo} alt="Logo" width="180" height="50" />
        </div>
      </div>

      <Nav className="flex-column sidebar-nav" as="nav" role="navigation">
        {menuItems.map((item, index) => {
          const IconComponent = item.icon;

          // Dropdown items (open on hover / focus)
          if (item.hasDropdown) {
            const isExpanded =
              item.dropdownType === "letters"
                ? isLettersExpanded
                : isInvitationsExpanded;

            return (
              <div
                key={`menu-${index}`}
                className={`sidebar-dropdown${isExpanded ? " expanded" : ""}`}
                onMouseEnter={() => {
                  if (!collapsed) handleDropdownToggle(item.dropdownType, true);
                }}
                onMouseLeave={() => {
                  if (!collapsed)
                    handleDropdownToggle(item.dropdownType, false);
                }}>
                {/* Parent row - not wrapped in LinkContainer so hover works reliably.
                    If you want parent to be clickable, you can wrap or add an onClick that navigates. */}
                <Nav.Link
                  className="sidebar-nav-item dropdown-toggle-item d-flex align-items-center"
                  aria-haspopup="true"
                  aria-expanded={isExpanded}
                  onFocus={handleFocus(item.dropdownType)}
                  onBlur={handleBlur(item.dropdownType)}
                  style={{ cursor: "pointer" }}>
                  <IconComponent className="sidebar-icon" />
                  {!collapsed && (
                    <>
                      <span className="sidebar-label ms-2">{item.label}</span>
                      {/* parent badge (if present on parent) */}
                      {item.badge && (
                        <span className="badge bg-primary ms-auto me-2">
                          {item.badge}
                        </span>
                      )}
                      {isExpanded ? (
                        <ChevronDown className="dropdown-arrow ms-2" />
                      ) : (
                        <ChevronRight className="dropdown-arrow ms-2" />
                      )}
                    </>
                  )}
                </Nav.Link>

                {/* Submenu shown on hover/focus (hidden if collapsed) */}
                {!collapsed && isExpanded && (
                  <div className="sidebar-submenu ps-3">
                    {item.subItems.map((subItem, subIndex) => {
                      const SubIconComponent = subItem.icon;
                      return (
                        <LinkContainer
                          to={subItem.path}
                          key={`sub-${index}-${subIndex}`}>
                          <Nav.Link
                            className="sidebar-nav-subitem d-flex align-items-center"
                            role="menuitem">
                            <SubIconComponent className="sidebar-subicon" />
                            <span className="sidebar-sublabel ms-2">
                              {subItem.label}
                            </span>
                            {subItem.badge && (
                              <span className="badge bg-secondary ms-auto">
                                {subItem.badge}
                              </span>
                            )}
                          </Nav.Link>
                        </LinkContainer>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // Regular menu items: wrap with LinkContainer so Nav.Link becomes a link
          return (
            <LinkContainer to={item.path} key={`menu-${index}`}>
              <Nav.Link
                className="sidebar-nav-item d-flex align-items-center"
                role="menuitem">
                <IconComponent className="sidebar-icon" />
                {!collapsed && (
                  <>
                    <span className="sidebar-label ms-2">{item.label}</span>
                    {item.badge && (
                      <span className="badge bg-primary ms-auto">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Nav.Link>
            </LinkContainer>
          );
        })}
      </Nav>

      {!collapsed && (
        <div className="sidebar-footer">
          <div className="profile-summary d-flex align-items-center">
            <img
              src="/images/avatar-placeholder.png"
              alt="Profile"
              className="profile-avatar rounded-circle"
              style={{ width: 40, height: 40 }}
            />
            <div className="profile-info ms-2">
              <h6 className="mb-0">John Doe</h6>
              <small>Professional Plan</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
