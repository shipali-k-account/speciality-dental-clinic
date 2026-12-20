
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select

driver = webdriver.Chrome()

try:
    driver.get(
        "https://speciality-dental-clinic-idsb.vercel.app/appointment"
    )

    # 1. Patient name
    driver.find_element(By.ID, "appt-name").send_keys("Bhoomika")

    # 2. Phone number
    driver.find_element(By.ID, "appt-phone").send_keys("9876543210")

    # 3. Email
    driver.find_element(By.ID, "appt-email").send_keys(
        "bhoomika@gmail.com"
    )

    # 4. Preferred date - React-compatible method
    date_field = driver.find_element(By.ID, "appt-date")

    driver.execute_script("""
        const input = arguments[0];

        const setter = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype,
            'value'
        ).set;

        setter.call(input, '2027-01-05');

        input.dispatchEvent(
            new Event('input', { bubbles: true })
        );
    """, date_field)

    # 5. Service dropdown
    service = Select(driver.find_element(By.ID, "appt-service"))
    service.select_by_index(1)

    # 6. Time slot - Evening
    time_slot = Select(driver.find_element(By.ID, "appt-time"))
    time_slot.select_by_visible_text(
        "Evening (4 PM – 6:30 PM)"
    )

    # 7. Notes
    driver.find_element(By.ID, "appt-message").send_keys(
        "Regular dental checkup"
    )

    print("All fields filled!")

    # Verify text fields
    checks = [
        ("Name", "appt-name", "Bhoomika"),
        ("Phone", "appt-phone", "9876543210"),
        ("Email", "appt-email", "bhoomika@gmail.com"),
        ("Date", "appt-date", "2027-01-05"),
        ("Notes", "appt-message", "Regular dental checkup")
    ]

    for label, element_id, expected in checks:
        actual = driver.find_element(
            By.ID, element_id
        ).get_attribute("value")

        print(label, ":", actual)

        assert actual == expected, f"{label} verification failed!"

    # Verify service
    selected_service = service.first_selected_option.text
    print("Service :", selected_service)

    assert service.first_selected_option.get_attribute("value") != "", \
        "Service not selected!"

    # Verify time slot
    selected_time = time_slot.first_selected_option.text
    print("Time slot :", selected_time)

    assert selected_time == "Evening (4 PM – 6:30 PM)", \
        "Time slot verification failed!"

    print("\nTEST PASSED: All 7 fields verified!")

except Exception as error:
    print("TEST FAILED:", error)

finally:
    driver.quit()
