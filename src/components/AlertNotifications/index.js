// Write your code here
import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'

import Notification from '../Notification'
import './index.css'

const AlertNotifications = () => (
  <div className="alert-container">
    <h1>Alert Notifications</h1>
    <Notification>
      <div className="notification">
        <AiFillCheckCircle className="icon success" />
        <div>
          <h1 className="title success">Success</h1>
          <p className="description">
            You can access all the files in the folder
          </p>
        </div>
      </div>
    </Notification>

    <Notification>
      <div className="notification">
        <RiErrorWarningFill className="icon error" />
        <div>
          <h1 className="title error">Error</h1>
          <p className="description">
            Sorry, you are not authorized to have access to delete the file
          </p>
        </div>
      </div>
    </Notification>

    <Notification>
      <div className="notification">
        <MdWarning className="icon warning" />
        <div>
          <h1 className="title warning">Warning</h1>
          <p className="description">
            Viewers of this file can see comments and suggestions
          </p>
        </div>
      </div>
    </Notification>

    <Notification>
      <div className="notification">
        <MdInfo className="icon info" />
        <div>
          <h1 className="title info">Info</h1>
          <p className="description">
            Anyone on the internet can view these files
          </p>
        </div>
      </div>
    </Notification>
  </div>
)

export default AlertNotifications
