import fs from 'fs';

const p = 'src/context/AppContext.tsx';
let c = fs.readFileSync(p, 'utf8');

// Fix fetchChildren
c = c.replace(/    \} catch \{\}\n    return childrenList;\n  \}, \[childrenList\]\);/g, "    } catch {}\n    return [];\n  }, []);");

// Fix addChild
const addChildOld = `  const addChild = useCallback(async (childData: Partial<ChildProfile>): Promise<ChildProfile> => {
    const payload = {
      familyId: childData.familyId || 'fam_1',
      name: childData.name?.trim() || 'Farzand',
      age: Number(childData.age) || 12,
      grade: Number(childData.grade) || 6,
      avatar: childData.avatar || '👦',
      interests: childData.interests || ['Dasturlash', 'Matematika'],
    };

    
    try {
      const res = await fetch('/api/children', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success && data.child) {
        const createdChild: ChildProfile = {
          ...data.child,
          pairedDevicesCount: 0,
          activeMode: 'NORMAL',
          todayStats: {
            gamingMinutes: 0,
            screenTimeMinutes: 0,
            learningMinutes: 0,
            activityMinutes: 0,
          },
        };
        setChildrenList((prev) => {
          const updated = [...prev.filter(c => c.id !== createdChild.id), createdChild];
          localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
          return updated;
        });
        setActiveChildId(createdChild.id);
        localStorage.setItem('yosh_avlod_active_child_id', createdChild.id);
        return createdChild;
      } else {
        throw new Error(JSON.stringify(data));
      }
    } catch (e: any) {
      throw e;
    }


    // Fallback local creation
    const fallbackChild: ChildProfile = {
      id: childData.id || \`child_\${Date.now()}\`,
      userId: childData.userId || \`user_child_\${Date.now()}\`,
      name: payload.name,
      age: payload.age,
      grade: payload.grade,
      avatar: payload.avatar,
      familyId: payload.familyId,
      currentLevel: 1,
      levelTitle: 'Boshlang‘ich Qahramon',
      currentXP: 0,
      nextLevelXP: 500,
      streakDays: 1,
      lastActive: 'Hozirgina qo‘shildi',
      interests: payload.interests,
      todayStats: {
        gamingMinutes: 0,
        screenTimeMinutes: 0,
        learningMinutes: 0,
        activityMinutes: 0,
      },
      pairedDevicesCount: 0,
      activeMode: 'NORMAL',
    };

    setChildrenList((prev) => {
      const updated = [...prev, fallbackChild];
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });

    setActiveChildId(fallbackChild.id);
    localStorage.setItem('yosh_avlod_active_child_id', fallbackChild.id);
    return fallbackChild;
  }, []);`;

const addChildNew = `  const addChild = useCallback(async (childData: Partial<ChildProfile>): Promise<ChildProfile> => {
    const payload = {
      familyId: childData.familyId || 'fam_1',
      name: childData.name?.trim() || 'Farzand',
      age: Number(childData.age) || 12,
      grade: Number(childData.grade) || 6,
      avatar: childData.avatar || '👦',
      interests: childData.interests || ['Dasturlash', 'Matematika'],
    };

    const res = await fetch('/api/children', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    
    let data;
    try {
      data = await res.json();
    } catch {
      throw new Error(JSON.stringify({ success: false, message: 'Tarmoq xatosi' }));
    }
    
    if (res.ok && data.success && data.child) {
      const createdChild: ChildProfile = {
        ...data.child,
        pairedDevicesCount: 0,
        activeMode: 'NORMAL',
        todayStats: {
          gamingMinutes: 0,
          screenTimeMinutes: 0,
          learningMinutes: 0,
          activityMinutes: 0,
        },
      };
      
      setChildrenList((prev) => {
        const updated = [...prev.filter(c => c.id !== createdChild.id), createdChild];
        localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
        return updated;
      });
      setActiveChildId(createdChild.id);
      localStorage.setItem('yosh_avlod_active_child_id', createdChild.id);
      
      // Sync from API just to be safe
      setTimeout(() => fetchChildren(), 100);
      
      return createdChild;
    } else {
      throw new Error(JSON.stringify(data));
    }
  }, [fetchChildren]);`;

c = c.replace(addChildOld, addChildNew);

const deleteChildOld = `  const deleteChild = useCallback(async (childId: string) => {
    try {
      await fetch(\`/api/children/\${childId}\`, {
        method: 'DELETE',
      });
    } catch {}

    setChildrenList((prev) => {
      const updated = prev.filter((c) => c.id !== childId);
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });

    // Also remove any authorized devices connected to this child
    setAuthorizedDevices((prev) => {
      const updated = prev.filter((d) => d.childId !== childId);
      localStorage.setItem('yosh_avlod_auth_devices', JSON.stringify(updated));
      return updated;
    });

    setActiveChildId((prev) => {
      if (prev === childId) {
        const remaining = childrenList.filter((c) => c.id !== childId);
        const nextId = remaining[0]?.id || 'child_1';
        localStorage.setItem('yosh_avlod_active_child_id', nextId);
        return nextId;
      }
      return prev;
    });
  }, [childrenList]);`;

const deleteChildNew = `  const deleteChild = useCallback(async (childId: string) => {
    let res;
    try {
      res = await fetch(\`/api/children/\${childId}\`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      });
    } catch {
      throw new Error('Tarmoq xatosi. Iltimos tekshirib qaytadan urinib ko\\'ring.');
    }

    if (!res.ok) {
      if (res.status === 403 || res.status === 401) {
        throw new Error('Sizda bu farzandni o\\'chirish huquqi yo\\'q.');
      }
      throw new Error('O\\'chirishda xatolik yuz berdi.');
    }

    const data = await res.json();
    if (!data.success) {
      throw new Error(data.message || 'Farzandni o\\'chirishda xatolik');
    }

    setChildrenList((prev) => {
      const updated = prev.filter((c) => c.id !== childId);
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });

    // Also remove any authorized devices connected to this child
    setAuthorizedDevices((prev) => {
      const updated = prev.filter((d) => d.childId !== childId);
      localStorage.setItem('yosh_avlod_auth_devices', JSON.stringify(updated));
      return updated;
    });

    setActiveChildId((prev) => {
      if (prev === childId) {
        setChildrenList(currentChildren => {
          const remaining = currentChildren.filter((c) => c.id !== childId);
          const nextId = remaining[0]?.id || 'child_1';
          localStorage.setItem('yosh_avlod_active_child_id', nextId);
          return currentChildren; // we just want to get the nextId, avoiding stale closure on childrenList
        });
        
        // better way to get next child without stale closure:
        let nextId = 'child_1';
        try {
          const savedStr = localStorage.getItem('yosh_avlod_children');
          if (savedStr) {
            const arr = JSON.parse(savedStr);
            if (arr.length > 0) nextId = arr[0].id;
          }
        } catch(e) {}
        
        localStorage.setItem('yosh_avlod_active_child_id', nextId);
        return nextId;
      }
      return prev;
    });
    
    // final sync
    fetchChildren();
  }, [fetchChildren]);`;

c = c.replace(deleteChildOld, deleteChildNew);

fs.writeFileSync(p, c);
console.log("Patched AppContext");
