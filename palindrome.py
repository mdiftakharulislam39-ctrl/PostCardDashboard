def is_palindrome(text):
    text = text.lower()  # ignore case
    return text == text[::-1]  # compare with reversed string


