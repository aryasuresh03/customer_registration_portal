-- Run this script in SQL Server (e.g., SSMS) to create the database and Customers table.
-- It creates a database named CustomerDB and the Customers table.

IF DB_ID('CustomerDB') IS NULL
BEGIN
  CREATE DATABASE CustomerDB;
END;
GO

USE CustomerDB;
GO

IF OBJECT_ID('dbo.Customers', 'U') IS NOT NULL
  DROP TABLE dbo.Customers;
GO

CREATE TABLE dbo.Customers (
    ID INT IDENTITY(1,1) PRIMARY KEY,
    CompanyName NVARCHAR(100) NOT NULL,
    CompanyMailID NVARCHAR(100) NOT NULL,
    CompanyAddress NVARCHAR(200) NOT NULL,
    CompanyContact1 NVARCHAR(50) NOT NULL,
    CompanyContact2 NVARCHAR(50) NULL,
    Country NVARCHAR(50) NOT NULL
);
GO
