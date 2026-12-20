from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("https://speciality-dental-clinic-idsb.vercel.app/appointment")

name_field = driver.find_element(By.ID, "appt-name")

name_field.send_keys("Bhoomika")

print("Name entered successfully!")

input("Press Enter to close...")
driver.quit()