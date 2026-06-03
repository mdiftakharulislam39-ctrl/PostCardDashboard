from palindrome import is_palindrome

def test_valid_palindrome():
    assert is_palindrome("racecar") == True

def test_non_palindrome():
    assert is_palindrome("hello") == False

def test_edge_cases():
    assert is_palindrome("RaceCar") == True
    assert is_palindrome("") == True
    assert is_palindrome("A") == True
    
    