# CAMPUS LOST AND FOUND PORTAL

## PROJECT REPORT

### 1. Introduction

The Campus Lost and Found Portal is a full-stack web application developed to help students report lost belongings and find items reported by other students.

The application provides a centralized platform where students can report lost and found items, search listings, submit claims, and track recovery requests.

### 2. Problem Statement

Students frequently lose personal belongings on campus. Other students may find these belongings but may not know how to identify or contact their owners.

Traditional lost-and-found methods are often unorganized and time-consuming.

This project provides a digital solution to make the process easier, faster, and more organized.

### 3. Objectives

- Develop a responsive web application.
- Allow students to register and log in.
- Enable students to report lost and found items.
- Provide item searching and filtering.
- Allow students to submit claims.
- Allow item owners to approve or reject claims.
- Store application data securely in MongoDB.
- Provide dashboards for tracking activities.

### 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Web page structure |
| CSS | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |

### 5. System Modules

**5.1 User Authentication**

Students can register, log in, and log out. Passwords are hashed before being stored.

**5.2 Item Management**

Users can report lost and found items with details such as name, category, description, and location.

**5.3 Search and Filtering**

Users can search for items and filter listings by category and item type.

**5.4 Claim Management**

Students can submit claims for found items. The item owner can approve or reject submitted claims.

**5.5 Dashboard**

The dashboard displays reported items, submitted claims, and received claims.

**5.6 Admin Management**

The administrator can view application statistics and manage administrative activities.

### 6. System Architecture

The application follows a client-server architecture.

1. The frontend sends HTTP requests.
2. The Express.js backend receives and processes requests.
3. Authentication middleware verifies protected requests.
4. Mongoose communicates with MongoDB.
5. The backend returns responses to the frontend.

### 7. Database Design

The application uses three main collections:

**Users**
- Name
- Email
- Password
- Role

**Items**
- Item name
- Category
- Description
- Location
- Type
- Status
- Reported by

**Claims**
- Item reference
- Claimed by
- Message
- Status

### 8. Testing

The following API and application functions were tested:

| Test | Expected Result |
|---|---|
| User registration | Account created |
| User login | Successful login |
| Get all items | Item listings displayed |
| Search items | Matching items displayed |
| Filter by category | Matching category displayed |
| Report an item | Item saved |
| Submit a claim | Claim submitted |
| Approve a claim | Claim approved |
| Reject a claim | Claim rejected |
| Unauthorized access | Access denied |
| Admin statistics | Statistics displayed |

### 9. Results

The application successfully connects the frontend, backend, and MongoDB database.

Sample item records were added, user authentication was tested, item searching and filtering worked, and claim approval and rejection were tested.

### 10. Future Enhancements

- Email notifications for claim updates.
- Image upload and item image previews.
- Advanced search options.
- Mobile application.
- Real-time notifications.
- Improved administrator management.

### 11. Conclusion

The Campus Lost and Found Portal provides an organized digital solution for managing lost and found belongings within a college campus.

The project demonstrates full-stack web development using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

It reduces the difficulty of reporting and recovering lost items and provides a foundation for future improvements.

### 12. References

- Node.js Documentation: https://nodejs.org/docs/
- Express.js Documentation: https://expressjs.com/
- MongoDB Documentation: https://www.mongodb.com/docs/
- Mongoose Documentation: https://mongoosejs.com/docs/
- MDN Web Docs: https://developer.mozilla.org/