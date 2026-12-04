# CS208 Full Stack Final Project - Donut Shop Application

- Name: Leonardo Gonzalez
- GitHub: [https://github.com/LeonardoGonzalez1](https://github.com/LeonardoGonzalez1)
- Term: Fall 2026

## Project Description

This is my full-stack application for CS208, built with node.js. I built a web
application for a small donut shop that allows users to view and order donuts
online. The application uses Express for the backend and MariaDB (MySQL) for the
database. Please read the following instructions carefully because some of the
setup only needs to be done once.

# Database Setup

To set up the database, run the `install_db.sh` script. This script will install
MariaDB and start the server running. You only need to run this script once per
Codespace.


```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

Test to make sure the db is running:

```bash
sudo service mariadb status
```

You should see something similar to what is shown below.
```
* /usr/bin/mariadb-admin  Ver 10.0 Distrib 10.11.13-MariaDB, for debian-linux-gnu on x86_64
Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

Server version          10.11.13-MariaDB-0ubuntu0.24.04.1
Protocol version        10
Connection              Localhost via UNIX socket
UNIX socket             /run/mysqld/mysqld.sock
Uptime:                 10 min 23 sec

Threads: 1  Questions: 90  Slow queries: 0  Opens: 33  Open tables: 26  Queries per second avg: 0.144
```

Create the initial tables:

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

Refer to the create_demo_table.sql file for details about the table and its fields.


Check to make sure the tables were created correctly
```bash
mysql -u root -p -e 'show databases;'
```

```
Enter password:
+--------------------+
| Database           |
+--------------------+
| cs208demo          |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```


# Node.js Setup

To get debugging, run the command below in a [debug terminal](https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_javascript-debug-terminal) instead of a regular terminal.

Run the following commands to set up the project:

```bash
npm install
npm start
```

# Design Decisions

I made several design decisions while building the Downtown Donuts website to make it easy to navigate and give it a consistent appearance.

## Brand Colors and Fonts

I chose dark green and saffron yellow as the main colors for the website. These colors help create a consistent brand identity throughout the different pages. I also used Montserrat and Italianno fonts to give the website a combination of a modern and traditional appearance.

## Separate Website Pages: 

I organized the website into four main pages: Home, Menu, About Us, and Customer Comments. I wanted customers to be able to find important information without having everything crowded onto one page. The navigation bar and footer are shared across the pages to keep the layout consistent.

## Responsive Design:

I used CSS media queries to adjust the website for smaller screens. For example, the navigation spacing, font sizes, and page padding change when the screen width is 600 pixels or less. This helps make the website easier to use on mobile devices.

## Customer Comments and Pagination:

I added a customer comments section where visitors can leave feedback. I also implemented pagination so that only 10 comments are displayed per page instead of loading every comment at once. This keeps the comments section organized as more comments are added.

# Edge Cases

I added several checks to handle errors and unexpected user input.

- Empty Comments: If a visitor submits the form without entering a name or comment, the application displays an error message asking them to fill out both fields.

- Name Length: Names are limited to 50 characters. If someone submits a longer name, the application rejects it and displays an error message.

- Comment Length: Comments are limited to 1,000 characters. The form also includes a character limit, and the server checks the length again before saving the comment.

- Database Connection Errors: If the database is unavailable while loading comments, the application displays a message explaining that comments are temporarily unavailable and returns a 503 status code.

- Comment Submission Errors: If an error occurs while saving a comment, the application displays an error asking the visitor to try again later.

- No Existing Comments: If there are no comments in the database, the page displays a message inviting visitors to be the first to leave one.

- Invalid Pagination: If a visitor enters an invalid page number, the application defaults to page 1. If the requested page is higher than the available number of pages, it displays the last available page instead.

- Multiple Submit Clicks: After a visitor submits a comment, JavaScript disables the submit button and changes its text to "Submitting..." to help prevent accidental multiple submissions.

## Challenges & Learnings

- Preventing Double Submissions: One issue I ran into was figuring out how to prevent users from accidentally submitting the same comment more than once by clicking the button multiple times. I wanted the user to know that their comment was being submitted instead of leaving them wondering if the button worked. I fixed this by using JavaScript to disable the submit button temporarily after it is clicked once, giving the comment time to be processed.

- Comment Pagination: Another challenge was getting the comments to display across multiple pages instead of showing all of them at once. I had to figure out how to use SQL COUNT, LIMIT, and OFFSET to keep track of how many comments there were and display only 10 comments per page.  I also added checks for invalid page numbers and requests for pages beyond the last available page. This helped me better understand how to retrieve and organize database records.

## Citations

- W3Schools. HTML  https://www.w3schools.com/html/

- W3Schools. CSS  https://www.w3schools.com/css/

- W3Schools. JavaScript  https://www.w3schools.com/js/

- W3Schools. SQL  https://www.w3schools.com/sql/

- W3Schools. MySQL  https://www.w3schools.com/mysql/


