# Build context is ./backend (so the storefront in diregebeya-web can be bundled).
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY diregebeya-backend/pom.xml .
RUN mvn -B -q dependency:go-offline
COPY diregebeya-backend/src ./src
# Bundle the storefront so Spring Boot serves it at "/" (same origin as /api).
COPY diregebeya-web/index.html diregebeya-web/config.js ./src/main/resources/static/
RUN mvn -B -q -DskipTests package

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
