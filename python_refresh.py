#python
numbers = [1,2,3,4,5,6,7,8,9,10]
names = ["alice", "bob", "carol"]

# 1. Numbers divisibly by 3
divisible_by_3 = [n for n in numbers if n % 3 == 0]

# 2. Names in uppercase
uppercase_names = [name.upper() for name in names]

# 3. Dict of name -> length
name_lengths = {name:len(name) for name in names}

# print(divisible_by_3)
# print(uppercase_names)
# print(name_lengths)

# f-strings
city = "Madrid"
temp = 18
condition = "partly cloudy"

# #Print "Madrid: 18°, partly cloudy"
# print(f"{city}: {temp}°C, {condition}")

# # Print the temp multiplied by 1.8 + 32 (celsius to farenheit), 1 decimal place
# print(f"Farenheit: {temp * 1.8 + 32:.1f}°F")

# Decorators

# def my_decorator(func):
#     def wrapper():
#         print("Before the function runs")
#         func()
#         print("After the function runs")
#     return wrapper

# @my_decorator
# def say_hello():
#     print("Hello!")

# say_hello()

# import time

# def timer(func):
#     def wrapper(*args, **kwargs):
#         start = time.time()
#         result = func(*args, **kwargs)
#         end = time.time()
#         print(f"Ran in {end - start:.4f} seconds")
#         return result
#     return wrapper

# @timer
# def add(a, b):
#     return a + b

# print(add(3, 5))


# #Async
# import asyncio

# async def fetch_data():
#     print("Fetching...")
#     await asyncio.sleep(2)
#     print("Done fetching")
#     return {"data": 42}

# async def main():
#     result = await fetch_data()
#     print(f"Got: {result}")

# asyncio.run(main())