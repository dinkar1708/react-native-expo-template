import { Validators } from '@/core/utils/validators';

describe('Validators', () => {
  describe('validateUsername', () => {
    it('accepts a normal username', () => {
      expect(Validators.validateUsername('dinkar_1708')).toBeNull();
    });

    it.each([
      [undefined, 'Username is required'],
      ['', 'Username is required'],
      ['ab', 'Username must be at least 3 characters'],
      ['a'.repeat(31), 'Username must be less than 30 characters'],
      ['bad name!', 'Username can only contain letters, numbers, underscore, and hyphen'],
    ])('rejects %p', (value, message) => {
      expect(Validators.validateUsername(value)).toBe(message);
    });
  });

  describe('validatePassword', () => {
    it('accepts a strong password', () => {
      expect(Validators.validatePassword('Passw0rdOk')).toBeNull();
    });

    it.each([
      ['', 'Password is required'],
      ['Sh0rt', 'Password must be at least 8 characters'],
      ['lowercase1', 'Password must contain at least one uppercase letter'],
      ['UPPERCASE1', 'Password must contain at least one lowercase letter'],
      ['NoNumbers', 'Password must contain at least one number'],
    ])('rejects %p', (value, message) => {
      expect(Validators.validatePassword(value)).toBe(message);
    });
  });

  describe('validateEmail', () => {
    it('accepts a valid email', () => {
      expect(Validators.validateEmail('a.b+c@example.co')).toBeNull();
    });

    it.each(['', 'plain', 'a@b', 'a@.com', 'a b@example.com'])('rejects %p', (value) => {
      expect(Validators.validateEmail(value)).not.toBeNull();
    });
  });

  it('validateRequired uses the field name', () => {
    expect(Validators.validateRequired('', 'Name')).toBe('Name is required');
    expect(Validators.validateRequired('x', 'Name')).toBeNull();
  });

  it('validateMinLength and validateMaxLength', () => {
    expect(Validators.validateMinLength('abc', 5, 'Bio')).toBe('Bio must be at least 5 characters');
    expect(Validators.validateMinLength('abcde', 5)).toBeNull();
    expect(Validators.validateMaxLength('abcdef', 5, 'Bio')).toBe(
      'Bio must be less than 5 characters',
    );
    expect(Validators.validateMaxLength(null, 5)).toBeNull();
  });

  it('validatePhoneNumber needs 10 digits', () => {
    expect(Validators.validatePhoneNumber('(555) 123-4567')).toBeNull();
    expect(Validators.validatePhoneNumber('12345')).toBe('Please enter a valid phone number');
    expect(Validators.validatePhoneNumber('')).toBe('Phone number is required');
  });

  it('validateUrl', () => {
    expect(Validators.validateUrl('https://example.com/x')).toBeNull();
    expect(Validators.validateUrl('not a url')).toBe('Please enter a valid URL');
    expect(Validators.validateUrl('')).toBe('URL is required');
  });

  it('validateConfirmation', () => {
    expect(Validators.validateConfirmation('a', 'a', 'Password')).toBeNull();
    expect(Validators.validateConfirmation('a', 'b', 'Password')).toBe('Passwords do not match');
    expect(Validators.validateConfirmation('', 'b', 'Password')).toBe(
      'Password confirmation is required',
    );
  });
});
