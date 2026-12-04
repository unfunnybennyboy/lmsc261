import customtkinter as tk
import time
import pygame 


root = tk.CTk()
root.geometry("600x400")

def keydown(e):
    print(e.char)

root.bind("<KeyPress>", keydown)

# #music 
# pygame.mixer.init()
# pygame.mixer.music.load("__")
# pygame.mixer.music.play()
# while pygame.mixer.music.get_busy() :
#     time.sleep(1)

#text
max_time = 5
print ("Mash any key within", max_time, "seconds to test your might...")
start_time = time.time()
count = input("GO!!! ------>")

#timer
def countdown(seconds): 
    while seconds > 0 :
        mins, secs = divmod(seconds, 60)
        print (f"{mins:00d}:{secs:05d}", end="\r")
        time.sleep(1)
        seconds -=1

if time.time() - start_time < max_time:
    buttonpress = len(count)
    print("You pressed a key ", buttonpress, "times")
else :
    print("You weakling")


#button
def on_button_press() :
    text_in_entry = entry.get()
    print(text_in_entry)

button = tk.CTkButton(root, text = "Test your strength", command = on_button_press)

entry = tk.CTkEntry(root)
entry.pack()
button.pack()

root.mainloop()