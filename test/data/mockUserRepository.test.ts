import { MockUserRepository } from '@/data/remote/api/providers/user/mockUserRepository';

describe('MockUserRepository', () => {
  const repository = new MockUserRepository();

  it('returns a full first page', async () => {
    const page = await repository.getRepositories('any', 1, 10);
    expect(page).toHaveLength(10);
    expect(page[0].name).toBe('Repo 1');
  });

  it('returns a short last page', async () => {
    const page = await repository.getRepositories('any', 3, 10);
    expect(page).toHaveLength(5);
    expect(page[4].name).toBe('Repo 25');
  });

  it('returns an empty page after the end', async () => {
    expect(await repository.getRepositories('any', 4, 10)).toEqual([]);
  });
});
