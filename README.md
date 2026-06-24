<div align="center">
  <img src="https://via.placeholder.com/150x150?text=Theranix" alt="Theranix Logo" width="150" height="150">
  
  # 🛒 Theranix - Java Full Stack E-Commerce Platform
  
  **A scalable, secure, and modern e-commerce application built with Spring Boot and React.**

  [![Java](https://img.shields.io/badge/Java-17-%23ED8B00.svg?style=flat&logo=openjdk&logoColor=white)](https://www.java.com/)
  [![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.5-%236DB33F.svg?style=flat&logo=spring&logoColor=white)](https://spring.io/projects/spring-boot)
  [![React](https://img.shields.io/badge/React-19-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)](https://www.mysql.com/)

</div>

<br />

## 📖 Table of Contents
- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup-spring-boot)
  - [Frontend Setup](#frontend-setup-react)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 About the Project
Theranix is a comprehensive full-stack e-commerce solution designed to provide a seamless shopping experience for users and an intuitive management interface for administrators. It utilizes robust stateless authentication (JWT), modern responsive UI design, and an optimized relational database schema for high performance and scalability.

## ✨ Key Features
- **Authentication & Authorization**: Secure JWT-based login/registration with Role-Based Access Control (Admin vs. User).
- **Product Management**: Complete catalog browsing, product details viewing, and an Admin dashboard for inventory management (CRUD operations).
- **Cart & Order System**: Real-time shopping cart management and secure order checkout processes.
- **Responsive Design**: Mobile-first, fully responsive UI built with Tailwind CSS.
- **API Documentation**: Integrated Swagger UI for easy API testing and exploration.

## 🛠 Technology Stack

### Backend
* **Java 17** & **Spring Boot 3.2**
* **Spring Security & JWT** for stateless authentication
* **Spring Data JPA / Hibernate** for ORM
* **MySQL** database
* **Swagger/OpenAPI 3** for API documentation

### Frontend
* **React 19** with **Vite**
* **React Router DOM** for declarative routing
* **Tailwind CSS** for styling
* **Axios** for API requests

---

## 🏗 Architecture
The application follows a standard multi-tier client-server architecture:
- **Presentation Layer**: React frontend consuming RESTful APIs.
- **Controller Layer**: Spring Boot REST Controllers handling incoming HTTP requests.
- **Service Layer**: Core business logic, transaction management, and validation.
- **Data Access Layer**: Spring Data JPA repositories interacting with the MySQL database.

---

## 🏁 Getting Started

### Prerequisites
Make sure you have the following installed on your local machine:
- [Java Development Kit (JDK) 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- [Node.js (v18 or higher)](https://nodejs.org/)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)
- Maven (optional, wrapper is included)

### Backend Setup (Spring Boot)
1. **Configure the Database**:
   Ensure MySQL is running and create a new database named `ecommerce_db`.
   Update your `application.properties` (or `application.yml`) located in `src/main/resources`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
   spring.datasource.username=YOUR_MYSQL_USERNAME
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
2. **Run the Backend**:
   Navigate to the project root and use the Maven wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```
   *The backend will start on `http://localhost:8080`.*

### Frontend Setup (React)
1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
   *The frontend will start on `http://localhost:5173`.*

---

## 🔌 API Endpoints
Access the full interactive API documentation via Swagger UI when the backend is running:
👉 **`http://localhost:8080/swagger-ui.html`**

| Route | HTTP | Description | Access |
|---|---|---|---|
| `/api/auth/login` | `POST` | Authenticate user | Public |
| `/api/auth/register` | `POST` | Register new user | Public |
| `/api/products` | `GET` | Get all products | Public |
| `/api/cart` | `GET/POST` | Manage user cart | User |
| `/api/orders` | `POST` | Place an order | User |
| `/api/admin/products` | `POST/PUT/DELETE` | Manage products | Admin |

---

## 📸 Screenshots
*(Add your project screenshots here)*

| Home Page | Shopping Cart |
|:---:|:---:|
| <img src="https://via.placeholder.com/400x250?text=Home+Page" width="400"> | <img src="https://via.placeholder.com/400x250?text=Shopping+Cart" width="400"> |
| **Admin Dashboard** | **API Documentation** |
| <img src="https://via.placeholder.com/400x250?text=Admin+Dashboard" width="400"> | <img src="https://via.placeholder.com/400x250?text=Swagger+UI" width="400"> |

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](../../issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).

<div align="center">
  <b>Built with ❤️ by Theranix Team</b>
</div>
