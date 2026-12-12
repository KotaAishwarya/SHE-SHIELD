# SHE-SHIELD – Smart Safety System for Women

SHE-SHIELD is a women's safety application designed to support emergency assistance, location awareness, and trusted-contact management through a web-based platform.

## Features

- **Voice-Based SOS:** Trigger an emergency alert using a voice command.
- **Emergency Dashboard:** Access SOS and safety-related information.
- **Live Location Tracking:** View location information through an interactive map.
- **Risk-Zone Awareness:** Receive alerts about nearby risk zones and information about safer places.
- **Trusted Contacts:** Add and manage emergency contacts.
- **AR Media Capture:** Capture supporting media during emergency situations.

## Technologies Used

- Java 17
- Spring Boot
- Spring Boot REST APIs
- MySQL
- HTML
- CSS
- JavaScript
- Leaflet Maps

## Project Structure

```text
she-shield/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/sheshield/she_shield/
│   │   └── resources/
│   │       ├── static/
│   │       └── application.properties
│   └── test/
├── pom.xml
├── mvnw
└── mvnw.cmd
```

## Setup and Installation

### Prerequisites

- Java 17 or later
- MySQL
- Git

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/KotaAishwarya/SHE-SHIELD.git
```

**2. Navigate to the project directory**

```bash
cd SHE-SHIELD
```

**3. Create a MySQL database**

```sql
CREATE DATABASE she_shield;
```

**4. Configure database credentials**

Create a file named `application-local.properties` inside:

`src/main/resources/`

Add your own MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/she_shield
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

Replace the placeholders with your local MySQL username and password.

**5. Run the application**

On Windows:

```bash
.\mvnw.cmd spring-boot:run
```

**6. Open the application**

Open your browser and visit:

```text
http://localhost:8080
```

## Author

**Kota Aishwarya**

GitHub: https://github.com/KotaAishwarya

---