-- Stored procedure to search customers by partial term across multiple columns.
USE CustomerDB;
GO
IF OBJECT_ID('dbo.SearchCustomers', 'P') IS NOT NULL
  DROP PROCEDURE dbo.SearchCustomers;
GO

CREATE PROCEDURE dbo.SearchCustomers
  @SearchTerm NVARCHAR(100)
AS
BEGIN
  SET NOCOUNT ON;
  SELECT * FROM dbo.Customers
  WHERE 
    CompanyName LIKE '%' + @SearchTerm + '%' OR
    CompanyMailID LIKE '%' + @SearchTerm + '%' OR
    CompanyContact1 LIKE '%' + @SearchTerm + '%' OR
    CompanyContact2 LIKE '%' + @SearchTerm + '%' OR
    Country LIKE '%' + @SearchTerm + '%';
END;
GO
